import styles from "./Messages.module.css";
import { useContext } from "react";
import { FrameContext } from "../../Frame.context";

function Messages() {
    const {
        msgs
    } = useContext(FrameContext);

    return (
        <div className={styles.messages}>

        </div>
    )
}

export default Messages;