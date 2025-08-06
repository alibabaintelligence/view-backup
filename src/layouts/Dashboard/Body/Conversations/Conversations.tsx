import { useEffect, useRef } from "react"
import Aside from "./Aside/Aside"
import styles from "./Conversations.module.css"
import { useConversations } from "./useConversations"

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
        </div>
    )
}
export default Comments
