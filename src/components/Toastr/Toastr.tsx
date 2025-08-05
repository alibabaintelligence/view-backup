"use client"

import { MessagesContext } from "@/context/Messages.context"
import { Fragment, useCallback, useContext, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import styles from "./Toastr.module.css"
import { IToastr } from "./Toastr.types"
import ToastrIcons from "./Toastr.icons"
import { MILISECONDS_MSGS } from "./Toastr.config"

interface ToastrProps {
    value: IToastr
}

const Toastr = ({ value }: ToastrProps) => {
    const { closeMsg } = useContext(MessagesContext)

    const putTimeOut = useRef<boolean>(false)

    const time = useCallback((): void => {
        const t: NodeJS.Timeout = setTimeout(() => {
            clearTimeout(t)
            closeMsg(value)
        }, MILISECONDS_MSGS)
    }, [closeMsg, value])

    useEffect(() => {
        if (putTimeOut.current) return
        putTimeOut.current = true
        time()
    }, [time])

    return (
        <div className={`${styles.msg} ${styles[value.type]}`}>
            <div className={styles.msg_left}>
                <span>
                    <ToastrIcons type={value.type} />
                </span>
                <p>{value.text}</p>
            </div>
            <button
                onClick={() => {
                    closeMsg(value)
                }}
                className={styles.msg_right}
            >
                <ToastrIcons type="xmark" />
            </button>
        </div>
    )
}

const Toastrs = () => {
    const { toastrMsgs } = useContext(MessagesContext)

    return (
        <div className={styles.container}>
            {toastrMsgs.map((value: IToastr, index: number) => {
                return (
                    <Fragment key={index}>
                        <Toastr value={value} />
                    </Fragment>
                )
            })}
        </div>
    )
}

const ToastrWrapper = () => {
    const [mounted, setMounted] = useState<boolean>(false)

    const mount = useCallback((): void => {
        setMounted(true)
    }, [])

    useEffect(mount)

    if (!mounted) return null
    return <>{createPortal(<Toastrs />, document.body)}</>
}
export default ToastrWrapper
