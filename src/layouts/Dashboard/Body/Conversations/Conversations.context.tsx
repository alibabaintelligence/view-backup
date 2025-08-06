import { createContext, Dispatch, SetStateAction, useState } from "react"
import Conversations from "./Conversations"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"

export const ConversationsContext = createContext<IConversationsContext>(
    {} as IConversationsContext
)

interface IConversationsContext {
    conversations: ICustomer[]
    isLoadingConversations: boolean
    setConversations: Dispatch<SetStateAction<ICustomer[]>>
    setIsLoadingConversations: Dispatch<SetStateAction<boolean>>
}

const ConversationsContextWrapper = () => {
    const [conversations, setConversations] = useState<ICustomer[]>([])
    const [isLoadingConversations, setIsLoadingConversations] = useState<boolean>(true)

    return (
        <ConversationsContext.Provider
            value={{
                conversations,
                isLoadingConversations,
                setConversations,
                setIsLoadingConversations,
            }}
        >
            <Conversations />
        </ConversationsContext.Provider>
    )
}

export default ConversationsContextWrapper
