import styles from "./Message.module.css";
import { IMsg } from "@/shared/interfaces/bots.interfaces";

interface Props {
    msg: IMsg
}

function Message({
    msg
}: Props) {
    
    return (
        <div className={`${styles.message} ${styles[msg.inception]}`}>
            {msg.text}
        </div>
    )
}

export default Message;