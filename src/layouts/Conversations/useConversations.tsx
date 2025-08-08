import { useContext } from "react"
import { MessagesContext } from "@/context/Messages.context"
import { getMyBusinessCustomersEndpoint } from "@/services/routes/businesses/businesses.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { ConversationsContext } from "./Conversations.context"

interface IUseConversationsRes {
    getMyBusinessCustomers: () => void
}
interface IUseConversations {
    (): IUseConversationsRes
}

export const useConversations: IUseConversations = () => {
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness } = useContext(WrapperContext)
    const {
        setConversations,
        setIsLoadingConversations,
        setMessages,
        setCurrentConversation,
        setIsDevMode,
        pageChat,
        canFetchMoreMessages,
    } = useContext(ConversationsContext)

    const getMyBusinessCustomers = () => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingConversations(true)
            setMessages([])
            canFetchMoreMessages.current = false
            pageChat.current = 0
            setCurrentConversation(null)
            setIsDevMode(false)
            const [data, error] = await getMyBusinessCustomersEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
            })
            setIsLoadingConversations(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setConversations(data.customers)
        }
        void doFetch()
    }

    return {
        getMyBusinessCustomers,
    }
}
