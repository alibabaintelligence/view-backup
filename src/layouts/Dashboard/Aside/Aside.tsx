import { DASHBOARD_CONVERSATIONS_ROUTE, DASHBOARD_ROUTE } from "@/utils/routes"
import styles from "./Aside.module.css"
import AsideLink from "./AsideLink/AsideLink"

const Aside = () => {
    return (
        <aside className={styles.aside}>
            <AsideLink type="overview" link={DASHBOARD_ROUTE}>
                General
            </AsideLink>
            <AsideLink type="comments" link={DASHBOARD_CONVERSATIONS_ROUTE}>
                Conversaciones
            </AsideLink>
        </aside>
    )
}
export default Aside
