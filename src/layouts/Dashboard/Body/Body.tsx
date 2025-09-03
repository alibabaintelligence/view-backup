import { useRouter } from "next/router"
import Nav from "../Nav/Nav"
import styles from "./Body.module.css"
import ConversationsContextWrapper from "../../Conversations/Conversations.context"
import CallsContextWrapper from "../../Calls/Calls.context"
import MenuContextWrapper from "../../Menu/Menu.context"
import AgentsContexttWrapper from "../../Agents/Agents.context"
import AdminContextWrapper from "../../Admin/Admin.context"
import {
    DASHBOARD_ADMIN_ROUTE,
    DASHBOARD_CONVERSATIONS_ROUTE,
    DASHBOARD_CALLS_ROUTE,
    DASHBOARD_ROUTE,
    DASHBOARD_AGENTS_ROUTE,
} from "@/utils/routes"
import { useContext } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import BodySkeleton from "./Body.skeleton"
import NoBusiness from "./NoBusiness/NoBusiness"

const Body = () => {
    const router = useRouter()
    const { currentBusiness, isLoadingBusinesses } = useContext(WrapperContext)

    const canLoadComponents = (): boolean => {
        return currentBusiness !== null
    }
    const loadNoBusinessComponent = (): boolean => {
        if (router.pathname === DASHBOARD_ADMIN_ROUTE) return false
        return currentBusiness === null
    }

    return (
        <div className={styles.body}>
            <Nav />
            {isLoadingBusinesses && <BodySkeleton />}
            {!isLoadingBusinesses && (
                <>
                    {loadNoBusinessComponent() && <NoBusiness />}
                    {canLoadComponents() && (
                        <>
                            {router.pathname === DASHBOARD_CONVERSATIONS_ROUTE && (
                                <ConversationsContextWrapper />
                            )}
                            {router.pathname === DASHBOARD_ROUTE && <MenuContextWrapper />}
                            {router.pathname === DASHBOARD_AGENTS_ROUTE && (
                                <AgentsContexttWrapper />
                            )}
                            {router.pathname === DASHBOARD_CALLS_ROUTE && <CallsContextWrapper />}
                        </>
                    )}

                    {router.pathname === DASHBOARD_ADMIN_ROUTE && <AdminContextWrapper />}
                </>
            )}
        </div>
    )
}
export default Body
