import { MessagesContext } from "@/context/Messages.context"
import { getAllBusinessesEndpoint } from "@/services/routes/businesses/businesses.admin.routes"
import { useContext } from "react"
import { AdminContext } from "../../Admin.context"

interface IUseAdminBusinessRes {
    getAllBusinesses: (more?: boolean) => void
}
interface IUseAdminBusiness {
    (): IUseAdminBusinessRes
}

export const useAdminBusiness: IUseAdminBusiness = () => {
    const {
        setIsLoadingAdminBusinesses,
        setAdminBusinesses,
        setIsLoadingMoreAdminBusinesses,
        setLastFetchAdminBusinesses,
    } = useContext(AdminContext)
    const { addToastrMsg } = useContext(MessagesContext)

    const getAllBusinesses = (more: boolean = false): void => {
        const doFetch = async (): Promise<void> => {
            if (more) {
                setIsLoadingMoreAdminBusinesses(true)
            } else {
                setIsLoadingAdminBusinesses(true)
            }

            const [data, error] = await getAllBusinessesEndpoint()
            const timestamp = new Date().getTime()
            setLastFetchAdminBusinesses(new Date(timestamp))
            setIsLoadingMoreAdminBusinesses(false)
            setIsLoadingAdminBusinesses(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setAdminBusinesses(data.businesses)
        }
        void doFetch()
    }

    return {
        getAllBusinesses,
    }
}
