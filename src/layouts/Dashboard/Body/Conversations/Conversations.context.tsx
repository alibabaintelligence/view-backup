import { createContext, Dispatch, SetStateAction, useState } from "react"
import Conversations from "./Conversations"
import { IConversation } from "@/shared/interfaces/conversations/conversations.interfaces"

export const ConversationsContext = createContext<IConversationsContext>(
    {} as IConversationsContext
)

interface IConversationsContext {
    conversations: IConversation[]
    isLoadingConversations: boolean
    setConversations: Dispatch<SetStateAction<IConversation[]>>
    setIsLoadingConversations: Dispatch<SetStateAction<boolean>>
}

const ConversationsContextWrapper = () => {
    const [conversations, setConversations] = useState<IConversation[]>([])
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
