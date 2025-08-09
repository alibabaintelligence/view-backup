import { createContext, Dispatch, RefObject, SetStateAction, useRef, useState } from "react"
import Admin from "./Admin"
import { TAdminDashboardTables, TAdminWindow } from "./Admin.types"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { createPortal } from "react-dom"
import ModalNewBusiness from "./Tables/Modals/ModalNewBusiness/ModalNewBusiness"
import { IClient } from "@/shared/interfaces/clients/clients.interfaces"
import ModalEditClient from "./Tables/Modals/ModalEditClient/ModalEditClient"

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
    isLoadingMoreAdminBusinesses: boolean
    setIsLoadingMoreAdminBusinesses: Dispatch<SetStateAction<boolean>>
    lastFetchAdminBusinesses: Date | null
    setLastFetchAdminBusinesses: Dispatch<SetStateAction<Date | null>>
    isOpenModalNewBusiness: boolean
    setIsOpenModalNewBusiness: Dispatch<SetStateAction<boolean>>
    refBusinessToUpdate: RefObject<IBusiness | null>
    adminClients: IClient[]
    setAdminClients: Dispatch<SetStateAction<IClient[]>>
    isLoadingAdminClients: boolean
    setIsLoadingAdminClients: Dispatch<SetStateAction<boolean>>
    isLoadingMoreAdminClients: boolean
    setIsLoadingMoreAdminClients: Dispatch<SetStateAction<boolean>>
    lastFetchAdminClients: Date | null
    setLastFetchAdminClients: Dispatch<SetStateAction<Date | null>>
    isOpenModalEditClient: boolean
    setIsOpenModalEditClient: Dispatch<SetStateAction<boolean>>
    refClientToUpdate: RefObject<IClient | null>
}

const AdminContextWrapper = () => {
    const [adminWindow, setAdminWindow] = useState<TAdminWindow>("home")
    const [dashboardSelectedTable, setDashboardSelectedTable] =
        useState<TAdminDashboardTables>("businesses")

    const [adminBusinesses, setAdminBusinesses] = useState<IBusiness[]>([])
    const [isLoadingAdminBusinesses, setIsLoadingAdminBusinesses] = useState<boolean>(true)
    const [isLoadingMoreAdminBusinesses, setIsLoadingMoreAdminBusinesses] = useState<boolean>(false)
    const [lastFetchAdminBusinesses, setLastFetchAdminBusinesses] = useState<Date | null>(null)
    const [isOpenModalNewBusiness, setIsOpenModalNewBusiness] = useState<boolean>(false)
    const refBusinessToUpdate = useRef<IBusiness | null>(null)

    const [adminClients, setAdminClients] = useState<IClient[]>([])
    const [isLoadingAdminClients, setIsLoadingAdminClients] = useState<boolean>(true)
    const [isLoadingMoreAdminClients, setIsLoadingMoreAdminClients] = useState<boolean>(false)
    const [lastFetchAdminClients, setLastFetchAdminClients] = useState<Date | null>(null)
    const [isOpenModalEditClient, setIsOpenModalEditClient] = useState<boolean>(false)
    const refClientToUpdate = useRef<IClient | null>(null)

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
                isLoadingMoreAdminBusinesses,
                setIsLoadingMoreAdminBusinesses,
                lastFetchAdminBusinesses,
                setLastFetchAdminBusinesses,
                isOpenModalNewBusiness,
                setIsOpenModalNewBusiness,
                refBusinessToUpdate,
                adminClients,
                setAdminClients,
                isLoadingAdminClients,
                setIsLoadingAdminClients,
                isLoadingMoreAdminClients,
                setIsLoadingMoreAdminClients,
                lastFetchAdminClients,
                setLastFetchAdminClients,
                isOpenModalEditClient,
                setIsOpenModalEditClient,
                refClientToUpdate,
            }}
        >
            {createPortal(<ModalNewBusiness />, document.body)}
            {createPortal(<ModalEditClient />, document.body)}
            <Admin />
        </AdminContext.Provider>
    )
}

export default AdminContextWrapper
