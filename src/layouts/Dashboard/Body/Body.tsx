import { useRouter } from "next/router"
import Nav from "../Nav/Nav"
import styles from "./Body.module.css"
import ConversationsContextWrapper from "./Conversations/Conversations.context"
import { DASHBOARD_ADMIN_ROUTE, DASHBOARD_CONVERSATIONS_ROUTE } from "@/utils/routes"
import { useContext } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import BodySkeleton from "./Body.skeleton"
import NoBusiness from "./NoBusiness/NoBusiness"

const Body = () => {
    const router = useRouter()
    const { currentBusiness, isLoadingBusinesses } = useContext(WrapperContext)

    const canLoadComponents = (): boolean => {
        return !isLoadingBusinesses && currentBusiness !== null
    }
    const loadNoBusinessComponent = (): boolean => {
        return !isLoadingBusinesses && currentBusiness === null
    }

    return (
        <div className={styles.body}>
            <Nav />

            {isLoadingBusinesses && <BodySkeleton />}
            {loadNoBusinessComponent() && <NoBusiness />}
            {canLoadComponents() && (
                <>
                    {router.pathname === DASHBOARD_CONVERSATIONS_ROUTE && (
                        <ConversationsContextWrapper />
                    )}
                    {router.pathname === DASHBOARD_ADMIN_ROUTE && (
                        <div className="w-full h-full bg-red-300"></div>
                    )}
                </>
            )}
        </div>
    )
}
export default Body
