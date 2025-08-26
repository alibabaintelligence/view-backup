import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { getBusinessCategoryInfoEndpoint } from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"
import { MenuContext } from "../Menu.context"
import { MessagesContext } from "@/context/Messages.context"

interface IUseCategoryViewRes {
    getBusinessCategoryInfo: () => void
    isLoading: boolean
}

interface IUseCategoryView {
    (): IUseCategoryViewRes
}

export const useCategoryView: IUseCategoryView = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { selectedCategory, setSelectedCategoryDataInfo } = useContext(MenuContext)

    const [isLoading, setIsLoading] = useState<boolean>(true)

    const getBusinessCategoryInfo = (): void => {
        if (currentBusiness === null) return
        if (selectedCategory === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [data, error] = await getBusinessCategoryInfoEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    catuid: selectedCategory.uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setSelectedCategoryDataInfo(data.category)
        }
        void doFetch()
    }

    return {
        getBusinessCategoryInfo,
        isLoading,
    }
}
