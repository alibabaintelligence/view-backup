import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { getBusinessCategoryModifierInfoEndpoint } from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"
import { MenuContext } from "../Menu.context"
import { MessagesContext } from "@/context/Messages.context"

interface IUseModifierViewRes {
    getBusinessCategoryModifierInfo: () => void
    isLoading: boolean
}

interface IUseModifierView {
    (): IUseModifierViewRes
}

export const useModifierView: IUseModifierView = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { selectedCategory, selectedCategoryModifier, setSelectedCategoryModifierDataInfo } =
        useContext(MenuContext)

    const [isLoading, setIsLoading] = useState<boolean>(true)

    const getBusinessCategoryModifierInfo = (): void => {
        if (currentBusiness === null) return
        if (selectedCategory === null) return
        if (selectedCategoryModifier === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [data, error] = await getBusinessCategoryModifierInfoEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    moduid: selectedCategoryModifier.uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setSelectedCategoryModifierDataInfo(data.modifier)
        }
        void doFetch()
    }

    return {
        getBusinessCategoryModifierInfo,
        isLoading,
    }
}
