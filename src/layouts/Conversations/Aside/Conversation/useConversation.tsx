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
        setCurrentConversation,
        setConversations,
        currentConversationRef,
    } = useContext(ConversationsContext)

    const mergeSmartMessages = (data: IGetCustomerMessagesFromBusinessData): void => {
        let msgsInFrontOfLastMsgRefresh: number = 0
        let maxLastMessageAtOfNewMsgs: Date | null = null
        const setOfUids = new Set<string>()

        for (let i = 0; i < data.messages.length; i++) {
            if (setOfUids.has(data.messages[i].uid)) continue

            if (currentConversationRef.current !== null) {
                if (data.messages[i].cat > currentConversationRef.current.last_message_at) {
                    msgsInFrontOfLastMsgRefresh = msgsInFrontOfLastMsgRefresh + 1
                }
            }
            setOfUids.add(data.messages[i].uid)

            if (maxLastMessageAtOfNewMsgs === null) {
                maxLastMessageAtOfNewMsgs = data.messages[i].cat
            } else if (data.messages[i].cat > maxLastMessageAtOfNewMsgs) {
                maxLastMessageAtOfNewMsgs = data.messages[i].cat
            }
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

        let newCRef: ICustomer | null = null

        let newLastMsgAt: any = null

        if (maxLastMessageAtOfNewMsgs === null) {
            newLastMsgAt = (currentConversationRef.current as any).last_message_at
        } else if (
            maxLastMessageAtOfNewMsgs > (currentConversationRef.current as any).last_message_at
        ) {
            newLastMsgAt = maxLastMessageAtOfNewMsgs
        } else {
            newLastMsgAt = (currentConversationRef.current as any).last_message_at
        }

        if (currentConversationRef.current !== null) {
            newCRef = {
                ...currentConversationRef.current,
                msgs_unread:
                    msgsInFrontOfLastMsgRefresh + currentConversationRef.current.msgs_unread,
                last_message_at: newLastMsgAt,
            }
        }

        currentConversationRef.current = newCRef

        setCurrentConversation(newCRef)
        setConversations((prev) => {
            const newC: ICustomer[] = []
            const setOfUids = new Set<string>()

            for (let i = 0; i < prev.length; i++) {
                if (setOfUids.has(prev[i].uid)) continue
                setOfUids.add(prev[i].uid)

                if (prev[i].uid === currentConversationRef.current?.uid) {
                    newC.push({
                        ...prev[i],
                        last_message_at: newLastMsgAt,
                    })
                    continue
                }
                newC.push(prev[i])
            }

            return newC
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
