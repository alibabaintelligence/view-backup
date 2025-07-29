import styles from "./Messages.module.css";
import { Fragment, useContext } from "react";
import { FrameContext } from "../Frame.context";
import { IMsg } from "@/shared/interfaces/bots.interfaces";
import Message from "./Message/Message";

function Messages() {
    const {
        msgs
    } = useContext(FrameContext);

    return (
        <div className={styles.messages}>
            {msgs.map((value: IMsg, index: number) => {
                return (
                    <Fragment key={index}>
                        <Message msg={value} />
                    </Fragment>
                )
            })}
        </div>
    )
}

export default Messages;