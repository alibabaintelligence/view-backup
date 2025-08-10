import { useContext } from "react"
import RotateRightIcon from "@/components/Icons/rotate-right"
import PlusIcon from "@/components/Icons/plus"
import styles from "./Tables.module.css"
import ChevronLeftIcon from "@/components/Icons/chevron-left"
import { AdminContext } from "../Admin.context"
import Button from "@/components/Button/Button"
import Businesses from "./Businesses/Businesses"
import Clients from "./Clients/Clients"
import { useAdminBusiness } from "./Businesses/useAdminBusinesses"
import { getCompleteDate } from "@/shared/utils/dates"
import { useAdminClients } from "./Clients/useAdminClients"

const Tables = () => {
    const {
        setAdminWindow,
        dashboardSelectedTable,
        setDashboardSelectedTable,
        isLoadingMoreAdminBusinesses,
        lastFetchAdminBusinesses,
        lastFetchAdminClients,
        setIsOpenModalNewBusiness,
        isLoadingMoreAdminClients,
    } = useContext(AdminContext)

    const { getAllBusinesses } = useAdminBusiness()
    const { getAllClients } = useAdminClients()

    const refreshData = () => {
        if (dashboardSelectedTable === "businesses") {
            getAllBusinesses(true)
            return
        }
        if (dashboardSelectedTable === "clients") {
            getAllClients(true)
            return
        }
    }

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
                <div className="flex gap-[10px] items-center">
                    <Button
                        onClick={() => {
                            setDashboardSelectedTable("businesses")
                        }}
                        size="sm"
                        type="outline"
                        className={`${dashboardSelectedTable === "businesses" && styles.selected} ${styles.rounded_btn}`}
                    >
                        Comercios
                    </Button>
                    <Button
                        onClick={() => {
                            setDashboardSelectedTable("clients")
                        }}
                        size="sm"
                        type="outline"
                        className={`${dashboardSelectedTable === "clients" && styles.selected} ${styles.rounded_btn}`}
                    >
                        Usuarios
                    </Button>
                </div>
                <div className="flex items-center gap-[10px]">
                    {lastFetchAdminBusinesses !== null &&
                        dashboardSelectedTable === "businesses" && (
                            <div className="text-slate-400 text-[.8rem] flex items-center">
                                * Última actualización: {getCompleteDate(lastFetchAdminBusinesses)}
                            </div>
                        )}
                    {lastFetchAdminClients !== null && dashboardSelectedTable === "clients" && (
                        <div className="text-slate-400 text-[.8rem] flex items-center">
                            * Última actualización: {getCompleteDate(lastFetchAdminClients)}
                        </div>
                    )}
                    <Button
                        isLoading={isLoadingMoreAdminBusinesses || isLoadingMoreAdminClients}
                        type="outline"
                        size="sm"
                        className={`${styles.refresh_btn} w-[111px] h-[33px]`}
                        onClick={refreshData}
                    >
                        <span className="flex items-center">
                            <RotateRightIcon
                                width="13"
                                height="13"
                                className="fill-slate-200 transition-colors"
                            />
                        </span>
                        <span>Actualizar</span>
                    </Button>
                    {dashboardSelectedTable === "businesses" && (
                        <Button
                            type="primary"
                            size="sm"
                            className={`${styles.new_btn} w-[111px] h-[33px]`}
                            onClick={() => {
                                setIsOpenModalNewBusiness(true)
                            }}
                        >
                            <span className="flex items-center">
                                <PlusIcon
                                    width="15"
                                    height="15"
                                    className="fill-slate-200 transition-colors"
                                />
                            </span>
                            <span>Nuevo</span>
                        </Button>
                    )}
                </div>
            </div>
            <div className={styles.wrapper}>
                {dashboardSelectedTable === "businesses" && <Businesses />}
                {dashboardSelectedTable === "clients" && <Clients />}
            </div>
        </div>
    )
}

export default Tables
