import { useContext } from "react"
import { MessagesContext } from "@/context/Messages.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { ConversationsContext } from "../../Conversations.context"
import { getCustomerMessagesFromBusinessEndpoint } from "@/services/routes/messages/messages.routes"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"

interface IUseConversationRes {
    getCustomerMessagesFromBusiness: (conversation: ICustomer) => void
}
interface IUseConversation {
    (): IUseConversationRes
}

export const useConversation: IUseConversation = () => {
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness } = useContext(WrapperContext)
    const { setMessages, setIsLoadingMessages, pageChat } = useContext(ConversationsContext)

    const getCustomerMessagesFromBusiness = (conversation: ICustomer) => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingMessages(true)
            const [data, error] = await getCustomerMessagesFromBusinessEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    custuid: conversation.uid,
                    page: pageChat.current,
                },
            })
            setIsLoadingMessages(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setMessages(data.messages)
        }
        void doFetch()
    }

    return {
        getCustomerMessagesFromBusiness,
    }
}
