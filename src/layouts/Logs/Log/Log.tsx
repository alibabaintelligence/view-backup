import { ILog } from "@/shared/interfaces/logs.interfaces";
import styles from "./Log.module.css";
import { useState } from "react";
import JSONRenderer from "./JSONRenderer/JSONRenderer";
import Message from "@/layouts/Frame/Messages/Message/Message";

interface Props {
    log: ILog
}

function Log({
    log
}: Props) {

    const [isOpen, setIsOpen] = useState<boolean>(false);

    if (log.log === "internal") {
        return (
            <Message
                msg={{
                    inception: "client",
                    text: log.name
                }}
                className="!bg-slate-300"
            />
        )
    }

    return (
        <div className={`${styles.log_body} ${styles[log.log]}`}>
            <div onClick={() => {
                setIsOpen(prev => !prev);
            }} className={styles.name}>
                {log.name}
            </div>
            {isOpen && (
                <div className={styles.body}>
                    <JSONRenderer>
                        {log.body}
                    </JSONRenderer>
                </div>
            )}
        </div>
    )
}

export default Log;