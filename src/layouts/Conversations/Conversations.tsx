import { useEffect, useRef } from "react"
import Aside from "./Aside/Aside"
import styles from "./Conversations.module.css"
import { useConversations } from "./useConversations"
import Frame from "./Frame/Frame"

const Comments = () => {
    const { getMyBusinessCustomers } = useConversations()

    const _controller_getMyBusinessCustomers = useRef<boolean>(false)
    useEffect(() => {
        if (_controller_getMyBusinessCustomers.current) return
        _controller_getMyBusinessCustomers.current = true
        getMyBusinessCustomers()
        // eslint-disable-next-line
    }, [])

    return (
        <div className={styles.conversations}>
            <Aside />
            <Frame />
        </div>
    )
}
export default Comments
