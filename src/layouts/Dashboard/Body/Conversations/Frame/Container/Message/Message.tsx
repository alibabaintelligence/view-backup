import styles from "./Message.module.css"
import RikoLogo from "@/components/Icons/custom/riko-logo"
import CircleInfoIcon from "@/components/Icons/circle-info"
import { ILog, IMessage } from "@/shared/interfaces/messages/messages.interfaces"
import { getInTextMostRelevantDateInChat } from "@/shared/utils/dates"
import { CSSProperties, useContext, useEffect, useRef, useState } from "react"
import { ConversationsContext } from "../../../Conversations.context"

interface Props {
    msg: IMessage
}

const Message = ({ msg }: Props) => {
    const { isDevMode } = useContext(ConversationsContext)

    const refLogs = useRef<HTMLDivElement | null>(null)
    const refMessageBox = useRef<HTMLDivElement | null>(null)
    const [adjustedHeightForMessageBox, setAdjustedHeightForMessageBox] = useState<number>(-1)

    const reconsiderWrapperHeight = (): void => {
        if (msg.inception === "customer") return
        if (refMessageBox.current === null) return

        let logsHeight = 0
        const messageBoxHeight = refMessageBox.current.offsetHeight + 40

        if (isDevMode && refLogs.current !== null) {
            logsHeight = refLogs.current.offsetHeight
        }

        const height = Math.max(logsHeight, messageBoxHeight)

        setAdjustedHeightForMessageBox(height)
    }

    const getStyles = (): CSSProperties => {
        const props: CSSProperties = {}

        if (adjustedHeightForMessageBox !== -1) {
            props.height = `${adjustedHeightForMessageBox}px`
        }

        return props
    }

    const zeroLogs = msg.logs.length === 0

    useEffect(reconsiderWrapperHeight, [isDevMode])

    return (
        <div className={styles.wrapper}>
            <div
                className={`${styles[msg.inception]} ${isDevMode && styles.dev_mode} ${styles.message}`}
                style={getStyles()}
            >
                <div ref={refMessageBox} className={styles.message_box}>
                    <div>{msg.text}</div>
                    <div className={styles.message_time}>
                        {getInTextMostRelevantDateInChat(msg.cat).lastRef !== "day" ? "Hace " : ""}
                        {getInTextMostRelevantDateInChat(msg.cat).text}
                    </div>
                </div>
                <div>
                    <div
                        className={`${msg.inception === "ai" ? "bg-red-500" : "bg-base-200"} w-[30px] h-[30px] rounded-full flex justify-center items-center`}
                    >
                        {msg.inception === "ai" && <RikoLogo width="25" height="25" />}
                    </div>
                </div>
                <div></div>
            </div>
            {isDevMode && msg.inception === "ai" && (
                <div
                    ref={refLogs}
                    className={`${styles.logs} ${zeroLogs ? styles.zero_logs : styles.with_logs}`}
                    style={{
                        height: zeroLogs ? "100%" : "auto",
                    }}
                >
                    {zeroLogs && (
                        <div className="flex gap-2 items-center">
                            <CircleInfoIcon width="15" height="15" className="fill-slate-200" />
                            <span>no se generaron logs</span>
                        </div>
                    )}
                    {!zeroLogs && (
                        <>
                            {[...msg.logs, ...msg.logs, ...msg.logs, ...msg.logs, ...msg.logs].map(
                                (value: ILog, index: number) => {
                                    return (
                                        <div key={index} className={styles.log}>
                                            <div className="flex gap-2 items-center">
                                                {value.type === "info" && (
                                                    <span className={styles.log_info}>INFO</span>
                                                )}
                                                {value.type === "error" && (
                                                    <span className={styles.log_error}>ERROR</span>
                                                )}
                                                {value.type === "system" && (
                                                    <span className={styles.log_sys}>SYSTEM</span>
                                                )}
                                                <span className="text-[.9rem] truncate text-slate-200">
                                                    {value.title}
                                                </span>
                                            </div>
                                        </div>
                                    )
                                }
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    )
}

export default Message
