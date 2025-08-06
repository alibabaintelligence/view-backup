import { useContext } from "react"
import styles from "./Container.module.css"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import { ConversationsContext } from "../../Conversations.context"
import ContainerSkeleton from "./Container.skeleton"

const Container = () => {
    const { isLoadingMessages, currentConversation } = useContext(ConversationsContext)

    const displayNoConversation = currentConversation === null
    const displaySkeleton = isLoadingMessages

    return (
        <div className={styles.container}>
            {displaySkeleton && <ContainerSkeleton />}
            {displayNoConversation && (
                <div className={styles.container_no_conversation}>
                    <CustomChooseConversationIcon />
                    <div>Escoge una conversación</div>
                </div>
            )}
        </div>
    )
}

export default Container
