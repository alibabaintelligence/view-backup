import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { Dispatch, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { IValue } from "@/components/DropdownSearch/DropdownSearch"
import {
    getBusinessCategoryItemInfoEndpoint,
    linkItemToFamilyEndpoint,
} from "@/services/routes/menu/menu.routes"

interface IUseNewFamilyModalRes {
    isLoadingAddNewItem: boolean
    setIsLoadingAddNewItem: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    linkItem: (myNewItems: IValue[]) => void
}

interface IUseNewFamilyModal {
    (): IUseNewFamilyModalRes
}

export const useNewFamilyModal: IUseNewFamilyModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        selectedCategoryItemDataInfo,
        setSelectedCategoryItemDataInfo,
        refEditFamily,
        setIsLinkItemToFamilyModalOpen,

        selectedCategory,
        selectedCategoryItem,
    } = useContext(MenuContext)

    const [isLoadingAddNewItem, setIsLoadingAddNewItem] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const linkItem = (myNewItems: IValue[]): void => {
        const ourRef = refEditFamily.current
        if (selectedCategoryItemDataInfo === null) return
        if (ourRef === null) return
        if (currentBusiness === null) return
        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewItem(true)
            const [_, error] = await linkItemToFamilyEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    famuid: ourRef.uid,
                    parentitemuid: selectedCategoryItemDataInfo.uid,
                    subitemuid: myNewItems.map((v) => v.key),
                },
            })
            if (error !== null) {
                setIsLoadingAddNewItem(false)
                setOnError(error.message)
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
            setIsLoadingAddNewItem(false)
            if (errorInfo !== null) {
                setOnError(errorInfo.message)
                return
            }
            if (data === null) return
            setSelectedCategoryItemDataInfo(data.item)
            setIsLinkItemToFamilyModalOpen(false)
        }
        void doFetch()
    }

    return {
        isLoadingAddNewItem,
        setIsLoadingAddNewItem,
        onError,
        setOnError,
        linkItem,
    }
}
