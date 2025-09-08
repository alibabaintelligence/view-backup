import { MessagesContext } from "@/context/Messages.context"
import {
    getAllBusinessesEndpoint,
    updateABusinessEndpoint,
} from "@/services/routes/businesses/businesses.admin.routes"
import { useContext, useState } from "react"
import { AdminContext } from "../../Admin.context"

interface IUseAdminBusinessRes {
    getAllBusinesses: (more?: boolean) => void
    isLoadingUpdateBusinesses: string | null
    updateBusinesses: (buid: string) => void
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

    const [isLoadingUpdateBusinesses, setIsLoadingUpdateBusinesses] = useState<string | null>(null)
    const updateBusinesses = (buid: string): void => {
        const doFetch = async (): Promise<void> => {
            setIsLoadingUpdateBusinesses(buid)
            const [_, error] = await updateABusinessEndpoint({
                urlArgs: {
                    buid,
                },
            })
            setIsLoadingUpdateBusinesses(null)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            addToastrMsg("Comercio actualizado con éxito", "success")
        }
        void doFetch()
    }

    return {
        getAllBusinesses,
        isLoadingUpdateBusinesses,
        updateBusinesses,
    }
}
