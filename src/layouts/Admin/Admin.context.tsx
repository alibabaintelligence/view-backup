import { createContext, Dispatch, SetStateAction, useState } from "react"
import Admin from "./Admin"
import { TAdminDashboardTables, TAdminWindow } from "./Admin.types"

export const AdminContext = createContext<IAdminContext>({} as IAdminContext)

interface IAdminContext {
    adminWindow: TAdminWindow
    setAdminWindow: Dispatch<SetStateAction<TAdminWindow>>
    dashboardSelectedTable: TAdminDashboardTables
    setDashboardSelectedTable: Dispatch<SetStateAction<TAdminDashboardTables>>
}

const AdminContextWrapper = () => {
    const [adminWindow, setAdminWindow] = useState<TAdminWindow>("home")
    const [dashboardSelectedTable, setDashboardSelectedTable] =
        useState<TAdminDashboardTables>("businesses")

    return (
        <AdminContext.Provider
            value={{
                adminWindow,
                setAdminWindow,
                dashboardSelectedTable,
                setDashboardSelectedTable,
            }}
        >
            <Admin />
        </AdminContext.Provider>
    )
}

export default AdminContextWrapper
