import { createContext, Dispatch, SetStateAction, useState } from "react"
import Conversations from "./Conversations"

export const ConversationsContext = createContext<IConversationsContext>(
    {} as IConversationsContext
)

interface IConversationsContext {}

const ConversationsContextWrapper = () => {
    return (
        <ConversationsContext.Provider value={{}}>
            <Conversations />
        </ConversationsContext.Provider>
    )
}

export default ConversationsContextWrapper
