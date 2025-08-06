import styles from "./Container.module.css"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"

const Container = () => {
    return (
        <div className={styles.container}>
            <div className={styles.container_no_conversation}>
                <CustomChooseConversationIcon />
                <div>Escoge una conversación</div>
            </div>
        </div>
    )
}

export default Container
