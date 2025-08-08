import { MessagesContext } from "@/context/Messages.context"
import { getAllBusinessesEndpoint } from "@/services/routes/businesses/businesses.routes"
import { useContext } from "react"
import { AdminContext } from "../../Admin.context"

interface IUseAdminBusinessRes {
    getAllBusinesses: () => void
}
interface IUseAdminBusiness {
    (): IUseAdminBusinessRes
}

export const useAdminBusiness: IUseAdminBusiness = () => {
    const { setIsLoadingAdminBusinesses, setAdminBusinesses } = useContext(AdminContext)
    const { addToastrMsg } = useContext(MessagesContext)

    const getAllBusinesses = (): void => {
        const doFetch = async (): Promise<void> => {
            setIsLoadingAdminBusinesses(true)
            const [data, error] = await getAllBusinessesEndpoint()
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
