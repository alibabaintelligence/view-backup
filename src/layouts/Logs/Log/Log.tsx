import { ILog } from "@/shared/interfaces/logs.interfaces";
import styles from "./Log.module.css";

interface Props {
    log: ILog
}

function Log({
    log
}: Props) {
    return (
        <div className={styles.log}>
            log
        </div>
    )
}

export default Log;