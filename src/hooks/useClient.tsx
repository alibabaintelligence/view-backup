import { MessagesContext } from "@/context/Messages.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useContext } from "react"

interface IUseClientRes {
    getSession: () => void
}
interface IUseClient {
    (): IUseClientRes
}

export const useClient: IUseClient = () => {
    const {} = useContext(MessagesContext)
    const { setClient, setIsLoadingAuth } = useContext(WrapperContext)

    const getSession = (): void => {
        const doFetch = async (): Promise<void> => {}
        void doFetch()
    }

    return {
        getSession,
    }
}
