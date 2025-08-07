import styles from "./Home.module.css"
import DatabaseIcon from "@/components/Icons/database"
import ChartLineIcon from "@/components/Icons/chart-line"
import { useContext } from "react"
import { AdminContext } from "../Admin.context"

const Home = () => {
    const { setAdminWindow } = useContext(AdminContext)

    return (
        <div className={styles.home}>
            <button
                onClick={() => {
                    setAdminWindow("dashboard")
                }}
                className={styles.card}
            >
                <div>
                    <DatabaseIcon width="60" height="60" />
                </div>
                <div>Registros</div>
            </button>
            <button className={`${styles.card} cursor-not-allowed`}>
                <div>
                    <ChartLineIcon width="60" height="60" />
                </div>
                <div>Métricas</div>
            </button>
        </div>
    )
}

export default Home
