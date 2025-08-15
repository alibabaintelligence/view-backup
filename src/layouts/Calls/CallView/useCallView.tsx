import { MessagesContext } from "@/context/Messages.context"
import { useContext } from "react"
import { CallsContext } from "../Calls.context"
import { getABusinessCallEndpoint } from "@/services/routes/calls/calls.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

interface IUseCallViewRes {
    getABusinessCall: () => void
}
interface IUseCallView {
    (): IUseCallViewRes
}

export const useCallView: IUseCallView = () => {
    const { setIsLoadingGetCompleteCall, selectedCallUid, setSelectedCompleteCall } =
        useContext(CallsContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness } = useContext(WrapperContext)

    const getABusinessCall = (): void => {
        if (currentBusiness === null) return
        if (selectedCallUid === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingGetCompleteCall(true)
            const [data, error] = await getABusinessCallEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    call_uid: selectedCallUid,
                },
            })
            setIsLoadingGetCompleteCall(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return

            if (data.call.content !== null) {
                data.call.content = JSON.parse(data.call.content as any)
            }

            setSelectedCompleteCall(data.call)
        }
        void doFetch()
    }

    return {
        getABusinessCall,
    }
}
