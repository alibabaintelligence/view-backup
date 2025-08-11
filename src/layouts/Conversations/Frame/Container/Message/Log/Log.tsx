import { ILog } from "@/shared/interfaces/messages/messages.interfaces"
import styles from "./Log.module.css"
import { useEffect, useState } from "react"
import JSONRenderer from "./JSONRenderer/JSONRenderer"

interface Props {
    log: ILog
    clickOnLog: () => any
}

const Log = ({ log, clickOnLog }: Props) => {
    const [open, setOpen] = useState<boolean>(false)
    const canDoClick: boolean = log.body !== null

    const onClick = (): void => {
        if (!canDoClick) return

        clickOnLog()
        setOpen((prev) => !prev)
    }

    // eslint-disable-next-line
    useEffect(clickOnLog, [open])

    return (
        <div className={styles.log}>
            <div
                className={`${styles.log_clickeable} ${canDoClick && styles.log_yes_click}`}
                onClick={onClick}
            >
                {log.type === "info" && <span className={styles.log_info}>INFO</span>}
                {log.type === "error" && <span className={styles.log_error}>ERROR</span>}
                {log.type === "system" && <span className={styles.log_sys}>SYSTEM</span>}
                <span className="text-[.9rem] truncate text-slate-200">{log.title}</span>
            </div>
            {open && (
                <div className={styles.log_body}>
                    <JSONRenderer>{log.body || ""}</JSONRenderer>
                </div>
            )}
        </div>
    )
}

export default Log
