import { createContext, Dispatch, RefObject, SetStateAction, useRef, useState } from "react"
import Calls from "./Calls"
import { ICall, ICallReduced } from "@/shared/interfaces/calls/calls.interfaces"
import { ICallMessage, useWebSocketsCalls } from "./useWebSocketsCalls"
import CallView from "./CallView/CallView"
import { createPortal } from "react-dom"
import ModalEditName from "./CallView/Frame/Tools/ModalEditName/ModalEditName"

export const CallsContext = createContext<ICallsContext>({} as ICallsContext)

interface ICallsContext {
    isLoadingGetAllCalls: boolean
    setIsLoadingGetAllCalls: Dispatch<SetStateAction<boolean>>
    allCalls: ICallReduced[]
    setAllCalls: Dispatch<SetStateAction<ICallReduced[]>>
    socketMessages: ICallMessage[]
    setOfSocketMessagesUidReviewed: RefObject<Set<string>>
    selectedCallUid: string | null
    setSelectedCallUid: Dispatch<SetStateAction<string | null>>
    selectedCompleteCall: ICall | null
    setSelectedCompleteCall: Dispatch<SetStateAction<ICall | null>>
    isOpenModalEditName: boolean
    setIsOpenModalEditName: Dispatch<SetStateAction<boolean>>
    isLoadingGetCompleteCall: boolean
    setIsLoadingGetCompleteCall: Dispatch<SetStateAction<boolean>>
}

const CallsContextWrapper = () => {
    const [isLoadingGetAllCalls, setIsLoadingGetAllCalls] = useState<boolean>(true)
    const [allCalls, setAllCalls] = useState<ICallReduced[]>([])
    const setOfSocketMessagesUidReviewed = useRef<Set<string>>(new Set<string>())

    const [selectedCallUid, setSelectedCallUid] = useState<string | null>(null)
    const [selectedCompleteCall, setSelectedCompleteCall] = useState<ICall | null>(null)
    const [isOpenModalEditName, setIsOpenModalEditName] = useState<boolean>(false)
    const [isLoadingGetCompleteCall, setIsLoadingGetCompleteCall] = useState<boolean>(true)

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
                selectedCallUid,
                setSelectedCallUid,
                selectedCompleteCall,
                setSelectedCompleteCall,
                isOpenModalEditName,
                setIsOpenModalEditName,
                isLoadingGetCompleteCall,
                setIsLoadingGetCompleteCall,
            }}
        >
            {createPortal(<ModalEditName />, document.body)}
            {selectedCallUid === null && <Calls />}
            {selectedCallUid !== null && <CallView />}
        </CallsContext.Provider>
    )
}

export default CallsContextWrapper
