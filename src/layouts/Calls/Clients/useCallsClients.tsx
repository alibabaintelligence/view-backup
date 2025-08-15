import { MessagesContext } from "@/context/Messages.context"
import { useContext } from "react"
import { CallsContext } from "../Calls.context"
import { getMyBusinessCallsEndpoint } from "@/services/routes/calls/calls.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

interface IUseCallsClientsRes {
    getMyBusinessCall: () => void
}
interface IUseCallsClients {
    (): IUseCallsClientsRes
}

export const useCallsClients: IUseCallsClients = () => {
    const { setIsLoadingGetAllCalls, setAllCalls } = useContext(CallsContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness } = useContext(WrapperContext)

    const getMyBusinessCall = (): void => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingGetAllCalls(true)
            const [data, error] = await getMyBusinessCallsEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
            })
            setIsLoadingGetAllCalls(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setAllCalls(data.calls)
        }
        void doFetch()
    }

    return {
        getMyBusinessCall,
    }
}
