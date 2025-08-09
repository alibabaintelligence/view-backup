import { MessagesContext } from "@/context/Messages.context"
import { useContext } from "react"
import { AdminContext } from "../../Admin.context"
import { getAllClientsEndpoint } from "@/services/routes/clients/clients.admin.routes"

interface IUseAdminClientsRes {
    getAllClients: (more?: boolean) => void
}
interface IUseAdminClients {
    (): IUseAdminClientsRes
}

export const useAdminClients: IUseAdminClients = () => {
    const {
        setIsLoadingAdminClients,
        setAdminClients,
        setIsLoadingMoreAdminClients,
        setLastFetchAdminClients,
    } = useContext(AdminContext)
    const { addToastrMsg } = useContext(MessagesContext)

    const getAllClients = (more: boolean = false): void => {
        const doFetch = async (): Promise<void> => {
            if (more) {
                setIsLoadingMoreAdminClients(true)
            } else {
                setIsLoadingAdminClients(true)
            }

            const [data, error] = await getAllClientsEndpoint()
            const timestamp = new Date().getTime()
            setLastFetchAdminClients(new Date(timestamp))
            setIsLoadingMoreAdminClients(false)
            setIsLoadingAdminClients(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setAdminClients(data.clients)
        }
        void doFetch()
    }

    return {
        getAllClients,
    }
}
