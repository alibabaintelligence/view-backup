import { useContext, useEffect, useRef } from "react"
import Aside from "./Aside/Aside"
import styles from "./Conversations.module.css"
import { useConversations } from "./useConversations"
import Frame from "./Frame/Frame"
import { WrapperContext } from "../Wrapper/Wrapper.context"
import { ConversationsContext } from "./Conversations.context"

const Comments = () => {
    const { getMyBusinessCustomers } = useConversations()
    const { currentBusiness } = useContext(WrapperContext)
    const { pageConversations } = useContext(ConversationsContext)

    const _controller_getMyBusinessCustomers = useRef<boolean>(false)
    const _controller_lastCurrentBusinessUid = useRef<string | null>(null)
    useEffect(() => {
        if (_controller_getMyBusinessCustomers.current) {
            if (currentBusiness?.uid === _controller_lastCurrentBusinessUid.current) {
                return
            }
        }
        _controller_getMyBusinessCustomers.current = true

        if (currentBusiness !== null) {
            _controller_lastCurrentBusinessUid.current = currentBusiness?.uid
        }

        pageConversations.current = 0
        getMyBusinessCustomers()
        // eslint-disable-next-line
    }, [currentBusiness])

    return (
        <div className={styles.conversations}>
            <Aside />
            <Frame />
        </div>
    )
}
export default Comments
