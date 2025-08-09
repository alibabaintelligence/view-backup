import { useContext } from "react"
import { MessagesContext } from "@/context/Messages.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { ConversationsContext } from "../../Conversations.context"
import {
    getCustomerMessagesFromBusinessEndpoint,
    IGetCustomerMessagesFromBusinessData,
} from "@/services/routes/messages/messages.routes"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"
import { MAX_NUMBER_OF_MSGS_PER_CALL } from "@/config/messages"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"

interface IUseConversationRes {
    getCustomerMessagesFromBusiness: (conversation: ICustomer) => void
}
interface IUseConversation {
    (): IUseConversationRes
}

export const useConversation: IUseConversation = () => {
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness } = useContext(WrapperContext)
    const {
        setMessages,
        setIsLoadingMessages,
        pageChat,
        canFetchMoreMessages,
        setIsLoadingMoreMessages,
        refMessageUidOfLastRefresh,
        setCurrentConversation,
    } = useContext(ConversationsContext)

    const mergeSmartMessages = (data: IGetCustomerMessagesFromBusinessData): void => {
        let msgsInFrontOfLastMsgRefresh: number = 0
        const setOfUids = new Set<string>()

        for (let i = 0; i < data.messages.length; i++) {
            if (setOfUids.has(data.messages[i].uid)) continue

            if (refMessageUidOfLastRefresh.current !== null) {
                if (data.messages[i].uid === refMessageUidOfLastRefresh.current) {
                    msgsInFrontOfLastMsgRefresh = i
                }
            }
            setOfUids.add(data.messages[i].uid)
        }

        setMessages((prev) => {
            const newMsgs: IMessage[] = []

            const setOfUids = new Set<string>()

            for (let i = 0; i < prev.length; i++) {
                if (setOfUids.has(prev[i].uid)) continue

                setOfUids.add(prev[i].uid)
                newMsgs.push(prev[i])
            }

            for (let i = 0; i < data.messages.length; i++) {
                if (setOfUids.has(data.messages[i].uid)) continue
                setOfUids.add(data.messages[i].uid)
                newMsgs.push(data.messages[i])
            }

            return newMsgs
        })

        refMessageUidOfLastRefresh.current = null

        if (msgsInFrontOfLastMsgRefresh === 0) return
        setCurrentConversation((prev) => {
            if (prev === null) return null
            return {
                ...prev,
                msgs_unread: msgsInFrontOfLastMsgRefresh,
            }
        })
    }

    const getCustomerMessagesFromBusiness = (conversation: ICustomer) => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            if (pageChat.current === 0) {
                setIsLoadingMessages(true)
            } else {
                setIsLoadingMoreMessages(true)
            }

            const [data, error] = await getCustomerMessagesFromBusinessEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    custuid: conversation.uid,
                    page: pageChat.current,
                },
            })
            setIsLoadingMessages(false)
            setIsLoadingMoreMessages(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return

            canFetchMoreMessages.current = data.messages.length >= MAX_NUMBER_OF_MSGS_PER_CALL

            mergeSmartMessages(data)
        }
        void doFetch()
    }

    return {
        getCustomerMessagesFromBusiness,
    }
}
