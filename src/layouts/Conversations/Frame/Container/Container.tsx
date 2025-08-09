import { Fragment, useContext, useEffect, useRef } from "react"
import styles from "./Container.module.css"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import { ConversationsContext } from "../../Conversations.context"
import ContainerSkeleton from "./Container.skeleton"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"
import Message from "./Message/Message"
import { useScroll } from "@/hooks/useScroll"
import { useConversation } from "../../Aside/Conversation/useConversation"
import Bounces from "@/components/Bounces/Bounces"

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
                            const lastCharInPlurals: string =
                                (currentConversation?.msgs_unread || 0) != 1 ? "s" : ""

                            return (
                                <Fragment key={index}>
                                    <Message amIFirstOne={index === 0} msg={value} />
                                    {needToAddNewMsgsBanner && (
                                        <div className="w-full flex justify-center">
                                            <div className="w-full h-[50px] flex items-center justify-center my-4 bg-base-300">
                                                <div className="w-fit py-1 px-3 bg-base-200 rounded-full text-slate-200 text-[.8rem]">
                                                    {currentConversation?.msgs_unread || 0} mensaje
                                                    {lastCharInPlurals} no leído{lastCharInPlurals}
                                                </div>
                                            </div>
                                        </div>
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
