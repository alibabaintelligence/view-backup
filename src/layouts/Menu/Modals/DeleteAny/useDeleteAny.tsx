import {
    deleteAnyItemEndpoint,
    getBusinessCategoryItemInfoEndpoint,
} from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { MessagesContext } from "@/context/Messages.context"
import { capitalizeFirstLetter } from "@/utils/text"
import {
    ICategoryItemFamilyComplete,
    ICategoryModifierItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"

interface IUseDeleteAnyRes {
    deleteAny: (e: FormEvent<HTMLFormElement>) => void
    isLoading: boolean
    setIsLoading: Dispatch<SetStateAction<boolean>>
    getTextToDelete: () => string
}

interface IUseDeleteAny {
    (): IUseDeleteAnyRes
}

export const useDeleteAny: IUseDeleteAny = () => {
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        refDeleteType,
        refDeleteUid,
        setIsDeleteAnyModalOpen,
        setSelectedCategory,
        setSelectedCategoryDataInfo,
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        setSelectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,

        selectedSubItem,
        setSelectedSubItem,
        setSelectedSubItemFamily,
        selectedCategory,
        selectedCategoryItem,
    } = useContext(MenuContext)

    const getTextToDelete = (): string => {
        const kind = refDeleteType.current
        if (kind === null) return ""
        if (kind === "category") return "categoría"
        if (kind === "category_item") return "platillo"
        if (kind === "recursion_category_item") return "sub-item"
        if (kind === "modifier") return "modificador"
        if (kind === "family") return "familia"
        if (kind === "modifier_item") return "opción"
        return ""
    }
    const getTextToDeleteGenre = (): string => {
        const kind = refDeleteType.current
        if (kind === null) return ""
        if (kind === "category") return "a"
        if (kind === "category_item") return "o"
        if (kind === "recursion_category_item") return "o"
        if (kind === "modifier") return "o"
        if (kind === "family") return "a"
        if (kind === "modifier_item") return "a"
        return ""
    }

    const hydratePageAfterDelete = (): void => {
        const kind = refDeleteType.current
        if (kind === null) return
        if (kind === "category") {
            setSelectedCategory(null)
            setSelectedCategoryDataInfo(null)
            return
        }
        if (kind === "category_item") {
            setSelectedCategoryItem(null)
            setSelectedCategoryItemDataInfo(null)
            return
        }
        if (kind === "recursion_category_item") {
            setSelectedSubItem(null)
            setSelectedSubItemFamily(null)
            return
        }
        if (kind === "modifier") {
            setSelectedCategoryModifier(null)
            setSelectedCategoryModifierDataInfo(null)
            return
        }
        if (kind === "family") {
            const uid = refDeleteUid.current

            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                const prevF: ICategoryItemFamilyComplete[] = prev.multi_families
                    ? prev.multi_families
                    : []
                const newF: ICategoryItemFamilyComplete[] = []

                for (let i = 0; i < prevF.length; i++) {
                    if (prevF[i].uid !== uid) {
                        newF.push(prevF[i])
                        continue
                    }
                }

                return {
                    ...prev,
                    multi_families: newF,
                }
            })
            return
        }
        if (kind === "modifier_item") {
            const uid = refDeleteUid.current

            setSelectedCategoryModifierDataInfo((prev) => {
                if (prev === null) return null

                const newItems: ICategoryModifierItemComplete[] = []
                const prevItems = prev.items ? prev.items : []

                for (let i = 0; i < prevItems.length; i++) {
                    if (prevItems[i].uid !== uid) {
                        newItems.push(prevItems[i])
                        continue
                    }
                }

                return {
                    ...prev,
                    items: newItems,
                }
            })

            return
        }
    }

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const deleteAny = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return
        const uid = refDeleteUid.current
        const kind = refDeleteType.current

        if (uid === null) return
        if (kind === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await deleteAnyItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    itemuid: uid,
                    kind: kind,
                    subitemuid:
                        kind === "recursion_category_item"
                            ? selectedSubItem
                                ? selectedSubItem.uid
                                : null
                            : null,
                },
            })
            addMenuChange()
            if (kind === "recursion_category_item") {
                if (selectedCategory === null) return
                if (selectedCategoryItem === null) return

                const [data, errorInfo] = await getBusinessCategoryItemInfoEndpoint({
                    urlArgs: {
                        buid: currentBusiness.uid,
                        catuid: selectedCategory.uid,
                        itemuid: selectedCategoryItem.uid,
                    },
                })
                setIsLoading(false)
                if (errorInfo !== null) {
                    addToastrMsg(errorInfo.message, "error")
                    return
                }
                if (data === null) return
                setSelectedCategoryItemDataInfo(data.item)
            }

            setIsLoading(false)
            setIsDeleteAnyModalOpen(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            hydratePageAfterDelete()
            addToastrMsg(
                `${capitalizeFirstLetter(getTextToDelete())} eliminad${getTextToDeleteGenre()} con éxito`,
                "success"
            )
        }
        void doFetch()
    }

    return {
        deleteAny,
        isLoading,
        setIsLoading,
        getTextToDelete,
    }
}
