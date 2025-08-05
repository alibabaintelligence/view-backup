import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { getSessionEndpoint } from "@/services/routes/clients/clients.routes"
import { useContext } from "react"

interface IUseClientRes {
    getSession: () => void
}
interface IUseClient {
    (): IUseClientRes
}

export const useClient: IUseClient = () => {
    const { setClient, setIsLoadingAuth } = useContext(WrapperContext)

    const getSession = (): void => {
        const doFetch = async (): Promise<void> => {
            setIsLoadingAuth(true)
            const [data, error] = await getSessionEndpoint()
            setIsLoadingAuth(false)

            if (error !== null) return
            if (data === null) return
            setClient(data.client)
        }
        void doFetch()
    }

    return {
        getSession,
    }
}
