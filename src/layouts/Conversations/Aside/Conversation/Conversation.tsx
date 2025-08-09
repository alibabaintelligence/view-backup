import styles from "./Conversation.module.css"
import PhoneFlipIcon from "@/components/Icons/phone-flip"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"
import { formatPhoneNumber } from "@/shared/utils/phones"
import { useContext } from "react"
import { ConversationsContext } from "../../Conversations.context"
import { useConversation } from "./useConversation"
import { getCompleteDateForConversations } from "@/shared/utils/dates"

interface Props {
    conversation: ICustomer
}

const Conversation = ({ conversation }: Props) => {
    const {
        currentConversation,
        setCurrentConversation,
        isLoadingMessages,
        setMessages,
        setIsDevMode,
        pageChat,
        canFetchMoreMessages,
        setConversations,
    } = useContext(ConversationsContext)
    const { getCustomerMessagesFromBusiness } = useConversation()

    const isCurrentConversation = (): boolean => {
        if (currentConversation === null) return false
        return currentConversation.uid === conversation.uid
    }

    const chooseConversation = (): void => {
        if (isCurrentConversation()) return
        if (isLoadingMessages) return
        setMessages([])
        canFetchMoreMessages.current = false
        pageChat.current = 0
        setIsDevMode(false)
        setCurrentConversation(conversation)
        setConversations((prev) => {
            const newC: ICustomer[] = []

            for (let i = 0; i < prev.length; i++) {
                if (prev[i].uid === conversation.uid) {
                    newC.push({
                        ...conversation,
                        msgs_unread: 0,
                    })
                    continue
                }
                newC.push(prev[i])
            }

            return newC
        })
        getCustomerMessagesFromBusiness(conversation)
    }

    const getName = (): string => {
        if (conversation.name === null) return "👤 Cliente sin nombre"
        return conversation.name
    }

    return (
        <button
            onClick={chooseConversation}
            className={`flex w-full flex-col p-2 bg-base-300 border-base-300 rounded-[6px] gap-2 items-start hover:bg-base-300-hover border hover:border-base-200-active ${isCurrentConversation() ? "!bg-base-200-active" : ""}`}
        >
            <div className="w-full flex justify-between">
                <div
                    className={`text-[.8rem] truncate pr-2 text-left text-slate-200 ${styles.name} ${conversation.msgs_unread === 0 && styles.name_full}`}
                >
                    {getName()}
                </div>
                {conversation.msgs_unread > 0 && (
                    <div className="min-w-[18px] px-[6px] w-fit h-[18px] bg-base-600 text-slate-100 rounded-full text-[.75rem] flex justify-center items-center">
                        {conversation.msgs_unread}
                    </div>
                )}
            </div>
            <div className="w-full flex gap-1 items-center">
                <div className="flex items-center">
                    <PhoneFlipIcon className="fill-slate-600" width="12.5" height="12.5" />
                </div>
                <div className="text-[.8rem] text-slate-500">
                    +{conversation.phone_country_code}{" "}
                    {formatPhoneNumber(conversation.phone_number)}
                </div>
            </div>
            <div className="w-full flex gap-1 text-[.8rem] items-center">
                {getCompleteDateForConversations(conversation.last_message_at).text}
            </div>
        </button>
    )
}
export default Conversation
