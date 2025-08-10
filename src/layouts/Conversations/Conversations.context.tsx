import { createContext, Dispatch, RefObject, SetStateAction, useRef, useState } from "react"
import Conversations from "./Conversations"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"
import ModalEditName from "./Frame/Tools/ModalEditName/ModalEditName"
import { createPortal } from "react-dom"

export const ConversationsContext = createContext<IConversationsContext>(
    {} as IConversationsContext
)

interface IConversationsContext {
    conversations: ICustomer[]
    isLoadingConversations: boolean
    setConversations: Dispatch<SetStateAction<ICustomer[]>>
    setIsLoadingConversations: Dispatch<SetStateAction<boolean>>
    currentConversation: ICustomer | null
    setCurrentConversation: Dispatch<SetStateAction<ICustomer | null>>
    isLoadingMessages: boolean
    setIsLoadingMessages: Dispatch<SetStateAction<boolean>>
    messages: IMessage[]
    setMessages: Dispatch<SetStateAction<IMessage[]>>
    isDevMode: boolean
    setIsDevMode: Dispatch<SetStateAction<boolean>>
    isOpenModalEditName: boolean
    setIsOpenModalEditName: Dispatch<SetStateAction<boolean>>
    pageChat: RefObject<number>
    canFetchMoreMessages: RefObject<boolean>
    isLoadingMoreMessages: boolean
    setIsLoadingMoreMessages: Dispatch<SetStateAction<boolean>>
    clearWhenChangeConversation: () => void
    isLoadingMoreConversations: boolean
    setIsLoadingMoreConversations: Dispatch<SetStateAction<boolean>>
    pageConversations: RefObject<number>
    canFetchMoreConversations: RefObject<boolean>
    clearWhenChangeBusiness: () => void
    currentConversationRef: RefObject<ICustomer | null>
}

const ConversationsContextWrapper = () => {
    const [conversations, setConversations] = useState<ICustomer[]>([])
    const [messages, setMessages] = useState<IMessage[]>([])
    const [currentConversation, setCurrentConversation] = useState<ICustomer | null>(null)
    const currentConversationRef = useRef<ICustomer | null>(null)
    const [isLoadingConversations, setIsLoadingConversations] = useState<boolean>(true)
    const [isLoadingMoreConversations, setIsLoadingMoreConversations] = useState<boolean>(false)
    const [isLoadingMessages, setIsLoadingMessages] = useState<boolean>(false)
    const [isLoadingMoreMessages, setIsLoadingMoreMessages] = useState<boolean>(false)
    const [isDevMode, setIsDevMode] = useState<boolean>(false)

    const [isOpenModalEditName, setIsOpenModalEditName] = useState<boolean>(false)
    const pageChat = useRef<number>(0)
    const canFetchMoreMessages = useRef<boolean>(false)

    const pageConversations = useRef<number>(0)
    const canFetchMoreConversations = useRef<boolean>(false)

    const clearWhenChangeConversation = () => {
        setMessages([])
        canFetchMoreMessages.current = false
        pageChat.current = 0
        setIsDevMode(false)
    }

    const clearWhenChangeBusiness = () => {
        pageConversations.current = 0
        canFetchMoreConversations.current = false
        setCurrentConversation(null)
        currentConversationRef.current = null
        setConversations([])
    }

    return (
        <ConversationsContext.Provider
            value={{
                conversations,
                isLoadingConversations,
                setConversations,
                setIsLoadingConversations,
                currentConversation,
                setCurrentConversation,
                isLoadingMessages,
                setIsLoadingMessages,
                messages,
                setMessages,
                isDevMode,
                setIsDevMode,
                isOpenModalEditName,
                setIsOpenModalEditName,
                pageChat,
                canFetchMoreMessages,
                isLoadingMoreMessages,
                setIsLoadingMoreMessages,
                clearWhenChangeConversation,
                isLoadingMoreConversations,
                setIsLoadingMoreConversations,
                pageConversations,
                canFetchMoreConversations,
                clearWhenChangeBusiness,
                currentConversationRef,
            }}
        >
            {createPortal(<ModalEditName />, document.body)}
            <Conversations />
        </ConversationsContext.Provider>
    )
}

export default ConversationsContextWrapper
