import { Fragment, useContext } from "react"
import styles from "./Container.module.css"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import { ConversationsContext } from "../../Conversations.context"
import ContainerSkeleton from "./Container.skeleton"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"
import Message from "./Message/Message"

const Container = () => {
    const { isLoadingMessages, currentConversation, messages } = useContext(ConversationsContext)

    const displayNoConversation = currentConversation === null
    const displaySkeleton = isLoadingMessages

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
                <div className={styles.container_messages}>
                    {[
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                        ...messages,
                    ].map((value: IMessage, index: number) => {
                        return (
                            <Fragment key={index}>
                                <Message msg={value} />
                            </Fragment>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default Container
