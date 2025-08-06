import styles from "./Message.module.css"
import RikoLogo from "@/components/Icons/custom/riko-logo"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"
import { getInTextMostRelevantDateInChat } from "@/shared/utils/dates"

interface Props {
    msg: IMessage
}

const Message = ({ msg }: Props) => {
    return (
        <div className={`${styles[msg.inception]} ${styles.message}`}>
            <div className={styles.message_box}>
                <div>{msg.text}</div>
                <div className={styles.message_time}>
                    {getInTextMostRelevantDateInChat(msg.cat).lastRef !== "day" ? "Hace " : ""}
                    {getInTextMostRelevantDateInChat(msg.cat).text}
                </div>
            </div>
            <div>
                <div
                    className={`${msg.inception === "ai" ? "bg-red-500" : "bg-base-200"} w-[30px] h-[30px] rounded-full flex justify-center items-center`}
                >
                    {msg.inception === "ai" && <RikoLogo width="25" height="25" />}
                </div>
            </div>
            <div></div>
        </div>
    )
}

export default Message
