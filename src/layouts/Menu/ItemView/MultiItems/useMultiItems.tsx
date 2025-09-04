import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import {
    editExceptionRecursionPriceEndpoint,
    getBusinessCategoryItemInfoEndpoint,
} from "@/services/routes/menu/menu.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { convertStringPriceToNumber } from "@/utils/prices"
import { MessagesContext } from "@/context/Messages.context"
import {
    ICategoryItemFamilyComplete,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"

interface IUseMultiItemsRes {
    exceptionPrice: string
    setExceptionPrice: Dispatch<SetStateAction<string>>
    hydrate: () => void
    editExceptionRecursionPrice: (e: FormEvent<HTMLFormElement>) => void
    isLoading: boolean
    setIsLoading: Dispatch<SetStateAction<boolean>>
}

interface IUseMultiItems {
    (): IUseMultiItemsRes
}

export const useMultiItems: IUseMultiItems = () => {
    const [exceptionPrice, setExceptionPrice] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const {
        selectedSubItem,
        selectedCategoryItemDataInfo,
        selectedCategory,
        selectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        setSelectedSubItem,
    } = useContext(MenuContext)
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)

    const hydrate = (): void => {
        if (selectedSubItem === null) {
            setExceptionPrice("")
            return
        }
        setExceptionPrice(selectedSubItem.price.toString())
    }

    const editExceptionRecursionPrice = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (currentBusiness === null) return
        if (selectedSubItem === null) return
        if (selectedCategoryItemDataInfo === null) return
        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await editExceptionRecursionPriceEndpoint({
                urlArgs: {
                    buid: currentBusiness?.uid,
                },
                body: {
                    itemuid: selectedCategoryItemDataInfo.uid,
                    subitemuid: selectedSubItem.uid,
                    price: convertStringPriceToNumber(exceptionPrice),
                },
            })

            if (error !== null) {
                setIsLoading(false)
                addToastrMsg(error.message, "error")
                return
            }
            addMenuChange()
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
        }
        void doFetch()
    }

    return {
        exceptionPrice,
        setExceptionPrice,
        hydrate,
        editExceptionRecursionPrice,
        isLoading,
        setIsLoading,
    }
}
