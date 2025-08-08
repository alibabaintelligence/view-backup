import { getPreferredBusinessUIDCache } from "@/cache/businesses"
import { MessagesContext } from "@/context/Messages.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { getMyBusinessesEndpoint } from "@/services/routes/businesses/businesses.routes"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { useContext } from "react"

interface IUseBusinessRes {
    getMyBusinesses: () => void
}
interface IUseBusiness {
    (): IUseBusinessRes
}

export const useBusiness: IUseBusiness = () => {
    const { setIsLoadingBusinesses, setBusinesses, setCurrentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)

    const smartSelectOfCurrentBusiness = (businesses: IBusiness[]): void => {
        if (businesses.length === 0) return
        const preferredBusinessUIDCache = getPreferredBusinessUIDCache()
        if (preferredBusinessUIDCache === null) {
            setCurrentBusiness(businesses[0])
            return
        }

        for (let i = 0; i < businesses.length; i++) {
            if (preferredBusinessUIDCache === businesses[i].uid) {
                setCurrentBusiness(businesses[i])
                return
            }
        }

        setCurrentBusiness(businesses[0])
    }

    const getMyBusinesses = (): void => {
        const doFetch = async (): Promise<void> => {
            setIsLoadingBusinesses(true)
            const [data, error] = await getMyBusinessesEndpoint()
            setIsLoadingBusinesses(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setBusinesses(data.businesses)
            smartSelectOfCurrentBusiness(data.businesses)
        }
        void doFetch()
    }

    return {
        getMyBusinesses,
    }
}
