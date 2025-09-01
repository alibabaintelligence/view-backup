import { Fragment, RefObject, useContext, useEffect, useRef } from "react"
import styles from "./Container.module.css"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import { ConversationsContext } from "../../Conversations.context"
import ContainerSkeleton from "./Container.skeleton"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"
import Message from "./Message/Message"
import { useScroll } from "@/hooks/useScroll"
import { useConversation } from "../../Aside/Conversation/useConversation"
import Bounces from "@/components/Bounces/Bounces"

interface MsgsUnreadProps {
    refContainerMessages: RefObject<HTMLDivElement | null>
}

const MsgsUnread = ({ refContainerMessages }: MsgsUnreadProps) => {
    const { currentConversation } = useContext(ConversationsContext)

    const refPositionedScroll = useRef<boolean>(false)
    const refContainerMessagesUnread = useRef<HTMLDivElement | null>(null)

    const positionScroll = (): void => {
        if (refPositionedScroll.current) return
        refPositionedScroll.current = true
        if (refContainerMessagesUnread.current === null) return
        if (refContainerMessages.current === null) return

        const GAP = 50
        refContainerMessages.current.scrollTop = refContainerMessagesUnread.current.offsetTop - GAP
    }

    // eslint-disable-next-line
    useEffect(positionScroll, [])

    const lastCharInPlurals: string = (currentConversation?.msgs_unread || 0) != 1 ? "s" : ""

    return (
        <div ref={refContainerMessagesUnread} className="w-full flex justify-center">
            <div className="w-full h-[50px] flex items-center justify-center my-4 bg-base-300">
                <div className="w-fit py-1 px-3 bg-base-200 rounded-full text-slate-200 text-[.8rem]">
                    {currentConversation?.msgs_unread || 0} mensaje
                    {lastCharInPlurals} no leído{lastCharInPlurals}
                </div>
            </div>
        </div>
    )
}

const Container = () => {
    const {
        isLoadingMessages,
        currentConversation,
        messages,
        canFetchMoreMessages,
        pageChat,
        isLoadingMoreMessages,
    } = useContext(ConversationsContext)
    const { onScroll, unLock } = useScroll()
    const { getCustomerMessagesFromBusiness } = useConversation()

    const displayNoConversation = currentConversation === null
    const displaySkeleton = isLoadingMessages
    const displayMoreLoader = isLoadingMoreMessages
    const refContainerMessages = useRef<HTMLDivElement | null>(null)

    const checkIfCanFetchMoreMsgs = (): void => {
        if (currentConversation === null) return
        if (!canFetchMoreMessages.current) return

        pageChat.current = pageChat.current + 1
        getCustomerMessagesFromBusiness(currentConversation)
    }

    // eslint-disable-next-line
    useEffect(unLock, [messages])

    return (
        <div
            className={styles.container}
            style={{
                paddingRight: messages.length > 0 ? "0px" : "20px",
            }}
        >
            {displaySkeleton && <ContainerSkeleton />}
            {displayNoConversation && (
                <div className={styles.container_no_conversation}>
                    <CustomChooseConversationIcon />
                    <div>Escoge una conversación</div>
                </div>
            )}
            {messages.length > 0 && (
                <>
                    {displayMoreLoader && (
                        <div className={styles.more_loader}>
                            <div className={styles.more_loader_container}>
                                <Bounces />
                            </div>
                        </div>
                    )}
                    <div
                        ref={refContainerMessages}
                        className={styles.container_messages}
                        onScroll={() => {
                            onScroll(refContainerMessages, checkIfCanFetchMoreMsgs)
                        }}
                    >
                        {messages.map((value: IMessage, index: number) => {
                            const needToAddNewMsgsBanner: boolean =
                                (currentConversation?.msgs_unread || 0) === index + 1

                            return (
                                <Fragment key={index}>
                                    <Message amIFirstOne={index === 0} msg={value} />
                                    {needToAddNewMsgsBanner && (
                                        <MsgsUnread refContainerMessages={refContainerMessages} />
                                    )}
                                </Fragment>
                            )
                        })}
                    </div>
                </>
            )}
        </div>
    )
}

export default Container
