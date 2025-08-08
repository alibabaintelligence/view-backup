import { createContext, Dispatch, SetStateAction, useState } from "react"
import Admin from "./Admin"
import { TAdminDashboardTables, TAdminWindow } from "./Admin.types"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"

export const AdminContext = createContext<IAdminContext>({} as IAdminContext)

interface IAdminContext {
    adminWindow: TAdminWindow
    setAdminWindow: Dispatch<SetStateAction<TAdminWindow>>
    dashboardSelectedTable: TAdminDashboardTables
    setDashboardSelectedTable: Dispatch<SetStateAction<TAdminDashboardTables>>
    adminBusinesses: IBusiness[]
    setAdminBusinesses: Dispatch<SetStateAction<IBusiness[]>>
    isLoadingAdminBusinesses: boolean
    setIsLoadingAdminBusinesses: Dispatch<SetStateAction<boolean>>
}

const AdminContextWrapper = () => {
    const [adminWindow, setAdminWindow] = useState<TAdminWindow>("home")
    const [dashboardSelectedTable, setDashboardSelectedTable] =
        useState<TAdminDashboardTables>("businesses")

    const [adminBusinesses, setAdminBusinesses] = useState<IBusiness[]>([])
    const [isLoadingAdminBusinesses, setIsLoadingAdminBusinesses] = useState<boolean>(true)

    return (
        <AdminContext.Provider
            value={{
                adminWindow,
                setAdminWindow,
                dashboardSelectedTable,
                setDashboardSelectedTable,
                adminBusinesses,
                setAdminBusinesses,
                isLoadingAdminBusinesses,
                setIsLoadingAdminBusinesses,
            }}
        >
            <Admin />
        </AdminContext.Provider>
    )
}

export default AdminContextWrapper
