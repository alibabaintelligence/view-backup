import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { getBusinessCategoryItemInfoEndpoint } from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"
import { MenuContext } from "../Menu.context"
import { MessagesContext } from "@/context/Messages.context"

interface IUseItemViewRes {
    getBusinessCategoryItemInfo: () => void
    isLoading: boolean
}

interface IUseItemView {
    (): IUseItemViewRes
}

export const useItemView: IUseItemView = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { selectedCategory, selectedCategoryItem, setSelectedCategoryItemDataInfo } =
        useContext(MenuContext)

    const [isLoading, setIsLoading] = useState<boolean>(true)

    const getBusinessCategoryItemInfo = (): void => {
        if (currentBusiness === null) return
        if (selectedCategory === null) return
        if (selectedCategoryItem === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [data, error] = await getBusinessCategoryItemInfoEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    catuid: selectedCategory.uid,
                    itemuid: selectedCategoryItem.uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setSelectedCategoryItemDataInfo(data.item)
        }
        void doFetch()
    }

    return {
        getBusinessCategoryItemInfo,
        isLoading,
    }
}
