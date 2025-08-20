import { MessagesContext } from "@/context/Messages.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { getBusinessMenuEndpoint } from "@/services/routes/menu/menu.routes"
import { useContext } from "react"
import { MenuContext } from "../Menu.context"

interface IUseItemsRes {
    getBusinessMenu: () => void
}

interface IUseItems {
    (): IUseItemsRes
}

export const useItems: IUseItems = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { setBusinessMenu, setIsLoadingBusinessMenu } = useContext(MenuContext)

    const getBusinessMenu = (): void => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingBusinessMenu(true)
            const [data, error] = await getBusinessMenuEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
            })
            setIsLoadingBusinessMenu(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setBusinessMenu(data.menu)
        }
        void doFetch()
    }

    return {
        getBusinessMenu,
    }
}
