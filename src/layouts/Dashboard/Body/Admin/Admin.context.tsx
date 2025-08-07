import { createContext, Dispatch, SetStateAction, useState } from "react"
import Admin from "./Admin"

export const AdminContext = createContext<IAdminContext>({} as IAdminContext)

interface IAdminContext {}

const AdminContextWrapper = () => {
    return (
        <AdminContext.Provider value={{}}>
            <Admin />
        </AdminContext.Provider>
    )
}

export default AdminContextWrapper
