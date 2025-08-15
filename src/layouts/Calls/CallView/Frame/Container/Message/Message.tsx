import styles from "./Message.module.css"
import RikoLogo from "@/components/Icons/custom/riko-logo"
import { getInTextMostRelevantDateInChat } from "@/shared/utils/dates"
import { ICallContentConversation } from "@/shared/interfaces/calls/calls.interfaces"

interface Props {
    msg: ICallContentConversation
    amIFirstOne: boolean
}

const Message = ({ msg, amIFirstOne }: Props) => {
    return (
        <div className={`${styles.wrapper} ${amIFirstOne && styles.wrapper_first_one}`}>
            <div className={`${styles[msg.speaker]} ${styles.message}`}>
                <div className={styles.message_box}>
                    <div className="whitespace-pre-wrap">{msg.message}</div>
                    <div className={styles.message_time}>
                        {getInTextMostRelevantDateInChat(msg.timestamp).lastRef !== "day"
                            ? "Hace "
                            : ""}
                        {getInTextMostRelevantDateInChat(msg.timestamp).text}
                    </div>
                </div>
                <div>
                    <div
                        className={`${msg.speaker === "assistant" ? "bg-red-500" : "bg-base-200"} w-[30px] h-[30px] rounded-full flex justify-center items-center`}
                    >
                        {msg.speaker === "assistant" && <RikoLogo width="25" height="25" />}
                    </div>
                </div>
                <div></div>
            </div>
        </div>
    )
}

export default Message
