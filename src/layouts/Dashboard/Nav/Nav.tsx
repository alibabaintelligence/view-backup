import Button from "@/components/Button/Button"
import { useDashboard } from "../useDashboard"
import styles from "./Nav.module.css"
import { useContext } from "react"
import IconUser from "@/components/Icons/user"
import IconBriefcase from "@/components/Icons/briefcase"
import IconRepeat from "@/components/Icons/repeat"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

type TStatus = "unknown" | "active" | "superadmin" | "inactive"
const MapStatusText = new Map<TStatus, string>()
MapStatusText.set("active", "activo")
MapStatusText.set("superadmin", "admin")
MapStatusText.set("inactive", "inactivo")
MapStatusText.set("unknown", "")

const Nav = () => {
    const { logout, isLoading } = useDashboard()

    const {
        client,
        currentBusiness,
        businesses,
        isLoadingBusinesses,
        isSuperAdmin,
        setIsOpenModalChooseBusinesses,
    } = useContext(WrapperContext)

    const getClientName = (): string => {
        if (client === null) return "N/A"

        let name = ""
        name += client.first_name

        if (client.middle_names !== null) {
            name += ` ${client.middle_names}`
        }

        name += ` ${client.first_last_name}`

        if (client.other_last_names !== null) {
            name += ` ${client.other_last_names}`
        }

        return name
    }

    const getBusinessName = (): string => {
        if (currentBusiness === null) return "N/A"
        return `${currentBusiness.nickname}@${currentBusiness.name_id}`
    }

    const getStatus = (): TStatus => {
        if (isSuperAdmin()) return "superadmin"
        if (isLoadingBusinesses) return "unknown"
        if (businesses.length === 0) return "inactive"
        return "active"
    }

    const getStatusColor = (): string => {
        const status = getStatus()
        if (status === "unknown") return "bg-slate-800"
        if (status === "inactive") return "bg-yellow-500"
        if (status === "active") return "bg-green-500"
        if (status === "superadmin") return "bg-blue-300"
        return ""
    }

    return (
        <nav className={styles.nav}>
            <div className="flex items-center gap-10">
                <div className="flex items-center gap-2">
                    <div className="p-[11px] bg-base-200 rounded-full">
                        <IconUser width="12.5" height="12.5" className="fill-white" />
                    </div>
                    <div className="py-2 px-5 bg-base-200 text-[.8rem] rounded-full">
                        {getClientName()}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="p-[11px] bg-base-200 rounded-full">
                        <IconBriefcase width="12.5" height="12.5" className="fill-white" />
                    </div>
                    <div
                        className={`flex gap-2 items-center pl-5 ${businesses.length > 1 ? "pr-3" : "pr-5"} bg-base-200 text-[.8rem] rounded-full`}
                    >
                        <div className="py-2">{getBusinessName()}</div>
                        {businesses.length > 1 && (
                            <button
                                onClick={() => {
                                    setIsOpenModalChooseBusinesses(true)
                                }}
                                className="p-[6px] rounded-[6px] hover:bg-slate-600 bg-slate-700 transition-colors"
                            >
                                <IconRepeat width="12.5" height="12.5" className="fill-white" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-10">
                <div className="bg-slate-800 text-slate-200 text-[.8rem] rounded-full py-2 h-[35px] min-w-[75px] px-5 flex gap-2 items-center border border-slate-700">
                    <div className={`${getStatusColor()} w-[6px] h-[6px] rounded-full`}></div>
                    <div className="flex items-center">{MapStatusText.get(getStatus())}</div>
                </div>
                <Button size="sm" type="outline" onClick={logout} isLoading={isLoading}>
                    Cerrar sesión
                </Button>
            </div>
        </nav>
    )
}
export default Nav
