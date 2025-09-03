import {
    DASHBOARD_ADMIN_ROUTE,
    DASHBOARD_CONVERSATIONS_ROUTE,
    DASHBOARD_CALLS_ROUTE,
    DASHBOARD_ROUTE,
    DASHBOARD_AGENTS_ROUTE,
} from "@/utils/routes"
import styles from "./Aside.module.css"
import AsideLink from "./AsideLink/AsideLink"
import { useContext } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

const Aside = () => {
    const { isSuperAdmin } = useContext(WrapperContext)

    return (
        <aside className={styles.aside}>
            <AsideLink type="overview" link={DASHBOARD_ROUTE}>
                Menú
            </AsideLink>
            <AsideLink type="agents" link={DASHBOARD_AGENTS_ROUTE}>
                Agentes
            </AsideLink>
            <AsideLink type="calls" link={DASHBOARD_CALLS_ROUTE}>
                Llamadas
            </AsideLink>
            <AsideLink type="comments" link={DASHBOARD_CONVERSATIONS_ROUTE}>
                Conversaciones
            </AsideLink>
            {isSuperAdmin() && (
                <AsideLink type="admin" link={DASHBOARD_ADMIN_ROUTE}>
                    Admin
                </AsideLink>
            )}
        </aside>
    )
}
export default Aside
