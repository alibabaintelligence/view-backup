import { ILog } from "@/shared/interfaces/messages/messages.interfaces"
import styles from "./Log.module.css"
import { useEffect, useState } from "react"
import JSONRenderer from "@/components/JSONRenderer/JSONRenderer"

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
                className={`${styles.log_clickeable} ${open ? "items-start" : "items-center"} ${canDoClick && styles.log_yes_click}`}
                onClick={onClick}
            >
                {log.type === "info" && (
                    <span className={`${styles.log_info} ${open ? "mt-[1px]" : ""}`}>INFO</span>
                )}
                {log.type === "error" && (
                    <span className={`${styles.log_error} ${open ? "mt-[1px]" : ""}`}>ERROR</span>
                )}
                {log.type === "system" && (
                    <span className={`${styles.log_sys} ${open ? "mt-[1px]" : ""}`}>SYSTEM</span>
                )}
                <span className={`text-[.9rem] ${open ? "" : "truncate"}  text-slate-200`}>
                    {log.title}
                </span>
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
