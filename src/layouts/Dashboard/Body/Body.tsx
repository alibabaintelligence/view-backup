import { useRouter } from "next/router"
import Nav from "../Nav/Nav"
import styles from "./Body.module.css"
import ConversationsContextWrapper from "./Conversations/Conversations.context"
import { DASHBOARD_CONVERSATIONS_ROUTE } from "@/utils/routes"

const Body = () => {
    const router = useRouter()

    return (
        <div className={styles.body}>
            <Nav />
            {router.pathname === DASHBOARD_CONVERSATIONS_ROUTE && <ConversationsContextWrapper />}
        </div>
    )
}
export default Body
