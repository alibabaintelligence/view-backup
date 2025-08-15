import { createContext, Dispatch, RefObject, SetStateAction, useRef, useState } from "react"
import Calls from "./Calls"
import { ICallReduced } from "@/shared/interfaces/calls/calls.interfaces"
import { ICallMessage, useWebSocketsCalls } from "./useWebSocketsCalls"

export const CallsContext = createContext<ICallsContext>({} as ICallsContext)

interface ICallsContext {
    isLoadingGetAllCalls: boolean
    setIsLoadingGetAllCalls: Dispatch<SetStateAction<boolean>>
    allCalls: ICallReduced[]
    setAllCalls: Dispatch<SetStateAction<ICallReduced[]>>
    socketMessages: ICallMessage[]
    setOfSocketMessagesUidReviewed: RefObject<Set<string>>
}

const CallsContextWrapper = () => {
    const [isLoadingGetAllCalls, setIsLoadingGetAllCalls] = useState<boolean>(true)
    const [allCalls, setAllCalls] = useState<ICallReduced[]>([])
    const setOfSocketMessagesUidReviewed = useRef<Set<string>>(new Set<string>())

    const { messages: socketMessages } = useWebSocketsCalls()

    return (
        <CallsContext.Provider
            value={{
                isLoadingGetAllCalls,
                setIsLoadingGetAllCalls,
                allCalls,
                setAllCalls,
                socketMessages,
                setOfSocketMessagesUidReviewed,
            }}
        >
            <Calls />
        </CallsContext.Provider>
    )
}

export default CallsContextWrapper
