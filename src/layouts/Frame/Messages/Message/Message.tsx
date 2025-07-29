import styles from "./Message.module.css";
import { IMsg } from "@/shared/interfaces/bots.interfaces";

interface Props {
    msg: IMsg;
    className?: string;
}

function Message({
    msg,
    className
}: Props) {
    
    return (
        <div className={`${styles.message} ${className} ${styles[msg.inception]}`}>
            {msg.text}
        </div>
    )
}

export default Message;