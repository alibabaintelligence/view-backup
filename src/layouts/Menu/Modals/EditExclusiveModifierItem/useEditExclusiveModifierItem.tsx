import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    getBusinessCategoryItemInfoEndpoint,
    updateExclusiveModifierItemEndpoint,
} from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { convertStringPriceToNumber } from "@/utils/prices"
import {
    ICategoryItemFamilyComplete,
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"

interface IUseEditExclusiveModifierItemModalRes {
    modifierItemName: string
    setModifierItemName: Dispatch<SetStateAction<string>>
    modifierItemPrice: string
    setModifierItemPrice: Dispatch<SetStateAction<string>>
    isLoadingEditCategoryModifierItem: boolean
    setIsLoadingEditCategoryModifierItem: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    updateExclusiveModifierItem: (e: FormEvent<HTMLFormElement>) => void
    hydrate: () => void
}

interface IUseEditExclusiveModifierItemModal {
    (): IUseEditExclusiveModifierItemModalRes
}

export const useEditExclusiveModifierItemModal: IUseEditExclusiveModifierItemModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setisEditExclusiveModifierItemModalOpen,
        refEditCategoryModifierItem,
        selectedCategoryItemDataInfo,
        setSelectedCategoryItemDataInfo,

        selectedSubItem,
        setSelectedSubItem,
        selectedSubItemFamily,
        selectedCategoryItem,
        selectedCategory,
    } = useContext(MenuContext)

    const [modifierItemName, setModifierItemName] = useState<string>("")
    const [modifierItemPrice, setModifierItemPrice] = useState<string>("")

    const [isLoadingEditCategoryModifierItem, setIsLoadingEditCategoryModifierItem] =
        useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const hydrate = (): void => {
        const ourRef = refEditCategoryModifierItem.current

        if (ourRef === null) return
        setModifierItemName(ourRef.name)
        setModifierItemPrice(ourRef.price.toString())
    }

    const updateExclusiveModifierItem = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        const ourRef = refEditCategoryModifierItem.current
        if (currentBusiness === null) return
        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return
        if (selectedCategoryItemDataInfo === null) return
        if (ourRef === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingEditCategoryModifierItem(true)
            const [_, error] = await updateExclusiveModifierItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    mod_item_price: convertStringPriceToNumber(modifierItemPrice),
                    moditemuid: ourRef.uid,
                    catitemuid: selectedCategoryItemDataInfo.uid,

                    subitemuid: selectedSubItem ? selectedSubItem.uid : null,
                },
            })
            if (error !== null) {
                setIsLoadingEditCategoryModifierItem(false)
                setOnError(error.message)
                return
            }
            addMenuChange()
            if (selectedSubItem !== null && selectedSubItemFamily !== null) {
                const [data, errorInfo] = await getBusinessCategoryItemInfoEndpoint({
                    urlArgs: {
                        buid: currentBusiness.uid,
                        catuid: selectedCategory.uid,
                        itemuid: selectedCategoryItem.uid,
                    },
                })
                setIsLoadingEditCategoryModifierItem(false)
                if (errorInfo !== null) {
                    setOnError(errorInfo.message)
                    return
                }
                if (data === null) return
                setSelectedCategoryItemDataInfo(data.item)

                const currFam: ICategoryItemFamilyComplete[] = data.item.multi_families
                    ? data.item.multi_families
                    : []
                for (let i = 0; i < currFam.length; i++) {
                    const f = currFam[i]

                    const currIt: ICategorySubItemComplete[] = f.items ? f.items : []
                    let letsBreak: boolean = false
                    for (let j = 0; j < currIt.length; j++) {
                        if (currIt[j].uid === selectedSubItem.uid) {
                            setSelectedSubItem(currIt[j])
                            letsBreak = true
                            break
                        }
                    }

                    if (letsBreak) break
                }
            } else {
                setIsLoadingEditCategoryModifierItem(false)
                setSelectedCategoryItemDataInfo((prev) => {
                    if (prev === null) return null

                    const prevModifiers: ICategoryModifierComplete[] = prev.modifiers
                        ? prev.modifiers
                        : []
                    const newModifiers: ICategoryModifierComplete[] = []

                    for (let i = 0; i < prevModifiers.length; i++) {
                        const mod = prevModifiers[i]
                        const modi: ICategoryModifierItemComplete[] = mod.items ? mod.items : []
                        const newModi: ICategoryModifierItemComplete[] = []

                        for (let j = 0; j < modi.length; j++) {
                            const item = modi[j]

                            if (item.uid !== ourRef.uid) {
                                newModi.push(item)
                                continue
                            }

                            newModi.push({
                                ...item,
                                price: convertStringPriceToNumber(modifierItemPrice) / 100,
                                condition: "modify",
                            })
                        }
                        newModifiers.push({
                            ...mod,
                            items: newModi,
                        })
                    }

                    return {
                        ...prev,
                        modifiers: newModifiers,
                    }
                })
            }
            setisEditExclusiveModifierItemModalOpen(false)
        }
        void doFetch()
    }

    return {
        modifierItemName,
        setModifierItemName,
        modifierItemPrice,
        setModifierItemPrice,
        isLoadingEditCategoryModifierItem,
        setIsLoadingEditCategoryModifierItem,
        onError,
        setOnError,
        updateExclusiveModifierItem,
        hydrate,
    }
}
