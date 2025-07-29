import { ILog } from "@/shared/interfaces/logs.interfaces";
import styles from "./Log.module.css";
import { useState } from "react";
import JSONRenderer from "./JSONRenderer/JSONRenderer";

interface Props {
    log: ILog
}

function Log({
    log
}: Props) {

    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <div className={`${styles.log} ${styles[log.log]}`}>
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