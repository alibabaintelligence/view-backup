import { logOutEndpoint } from "@/services/routes/clients/clients.routes"
import { useContext, useState } from "react"
import { MessagesContext } from "@/context/Messages.context"

interface IUseDashboardRes {
    logout: () => void
    isLoading: boolean
}
interface IUseDashboard {
    (): IUseDashboardRes
}

export const useDashboard: IUseDashboard = () => {
    const { addToastrMsg } = useContext(MessagesContext)

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const logout = () => {
        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await logOutEndpoint()
            setIsLoading(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }

            window.location.reload()
        }
        void doFetch()
    }

    return {
        logout,
        isLoading,
    }
}
