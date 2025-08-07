import { useContext } from "react"
import styles from "./Tables.module.css"
import ChevronLeftIcon from "@/components/Icons/chevron-left"
import { AdminContext } from "../Admin.context"
import Button from "@/components/Button/Button"
import Businesses from "./Businesses/Businesses"
import Clients from "./Clients/Clients"

const Tables = () => {
    const { setAdminWindow, dashboardSelectedTable, setDashboardSelectedTable } =
        useContext(AdminContext)

    return (
        <div className={styles.tables}>
            <div className="w-full flex justify-start items-center mb-6">
                <button
                    onClick={() => {
                        setAdminWindow("home")
                    }}
                    className="w-fit flex gap-2 items-center rounded-md px-2 hover:bg-base-200-active transition-colors"
                >
                    <div>
                        <ChevronLeftIcon width="12.5" height="12.5" className="fill-slate-200" />
                    </div>
                    <div className="text-slate-200 text-[.8rem]">regresar</div>
                </button>
            </div>
            <div className={styles.nav_btns}>
                <Button
                    onClick={() => {
                        setDashboardSelectedTable("businesses")
                    }}
                    size="sm"
                    type="outline"
                    className={`${dashboardSelectedTable === "businesses" && styles.selected}`}
                >
                    Comercios
                </Button>
                <Button
                    onClick={() => {
                        setDashboardSelectedTable("clients")
                    }}
                    size="sm"
                    type="outline"
                    className={`${dashboardSelectedTable === "clients" && styles.selected}`}
                >
                    Usuarios
                </Button>
            </div>
            <div className={styles.wrapper}>
                {dashboardSelectedTable === "businesses" && <Businesses />}
                {dashboardSelectedTable === "clients" && <Clients />}
            </div>
        </div>
    )
}

export default Tables
