import {
    createContext,
    Dispatch,
    SetStateAction,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react"
import Agents from "./Agents"
import { WrapperContext } from "../Wrapper/Wrapper.context"

export const AgentsContext = createContext<IAgentsContext>({} as IAgentsContext)

interface IAgentsContext {
    maxCancel: string
    setMaxCancel: Dispatch<SetStateAction<string>>
    isAgentActive: boolean
    setIsAgentActive: Dispatch<SetStateAction<boolean>>
}

const AgentsContexttWrapper = () => {
    const { currentBusiness } = useContext(WrapperContext)

    const [maxCancel, setMaxCancel] = useState<string>(
        currentBusiness?.max_whatsapp_cancel_time.toString() || "0"
    )
    const [isAgentActive, setIsAgentActive] = useState<boolean>(currentBusiness?.is_active || false)

    const clearAll = (): void => {
        setMaxCancel(currentBusiness?.max_whatsapp_cancel_time.toString() || "0")
        setIsAgentActive(currentBusiness?.is_active || false)
    }

    const controller_lastCurrentBusinessUid = useRef<string | null>(null)

    useEffect(() => {
        if (currentBusiness === null) return

        if (
            controller_lastCurrentBusinessUid.current !== null &&
            controller_lastCurrentBusinessUid.current === currentBusiness.uid
        ) {
            return
        }

        if (controller_lastCurrentBusinessUid.current === null) {
            controller_lastCurrentBusinessUid.current = currentBusiness.uid
            return
        }

        controller_lastCurrentBusinessUid.current = currentBusiness.uid

        clearAll()

        // eslint-disable-next-line
    }, [currentBusiness])

    return (
        <AgentsContext.Provider
            value={{
                maxCancel,
                setMaxCancel,
                isAgentActive,
                setIsAgentActive,
            }}
        >
            <Agents />
        </AgentsContext.Provider>
    )
}

export default AgentsContexttWrapper
