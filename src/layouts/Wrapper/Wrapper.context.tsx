import { createContext, Dispatch, SetStateAction, useEffect, useState } from "react"
import Wrapper from "./Wrapper"
import { IClient } from "@/shared/interfaces/clients/clients.interfaces"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"

export const WrapperContext = createContext<IWrapperContext>({} as IWrapperContext)

interface IWrapperContext {
    client: IClient | null
    setClient: Dispatch<SetStateAction<IClient | null>>
    isLoadingAuth: boolean
    setIsLoadingAuth: Dispatch<SetStateAction<boolean>>
    businesses: IBusiness[]
    setBusinesses: Dispatch<SetStateAction<IBusiness[]>>
    isLoadingBusinesses: boolean
    setIsLoadingBusinesses: Dispatch<SetStateAction<boolean>>
    currentBusiness: IBusiness | null
    setCurrentBusiness: Dispatch<SetStateAction<IBusiness | null>>
    isSuperAdmin: () => boolean
    isOpenModalChooseBusinesses: boolean
    setIsOpenModalChooseBusinesses: Dispatch<SetStateAction<boolean>>
    currentBusinessMenuPendingUpdates: number
    addMenuChange: () => void
    doForcedMenuUpdate: () => void
    currentBusinessMenuUat: Date | null
}

interface Props {
    children: any
}

const WrapperContextWrapper = ({ children }: Props) => {
    const [client, setClient] = useState<IClient | null>(null)
    const [businesses, setBusinesses] = useState<IBusiness[]>([])
    const [currentBusiness, setCurrentBusiness] = useState<IBusiness | null>(null)
    const [currentBusinessMenuPendingUpdates, setCurrentBusinessMenuPendingUpdates] =
        useState<number>(0)
    const [currentBusinessMenuUat, setCurrentBusinessMenuUat] = useState<Date | null>(null)
    const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true)
    const [isLoadingBusinesses, setIsLoadingBusinesses] = useState<boolean>(true)
    const [isOpenModalChooseBusinesses, setIsOpenModalChooseBusinesses] = useState<boolean>(false)

    const addMenuChange = (): void => {
        if (currentBusiness === null) return
        setCurrentBusinessMenuPendingUpdates((prev) => prev + 1)
        setBusinesses((prev) => {
            const pv: IBusiness[] = []
            for (let i = 0; i < prev.length; i++) {
                if (currentBusiness.uid !== prev[i].uid) {
                    pv.push(prev[i])
                    continue
                }
                pv.push({
                    ...prev[i],
                    menu_pending_updates: prev[i].menu_pending_updates + 1,
                })
            }
            return pv
        })
    }

    const doForcedMenuUpdate = (): void => {
        if (currentBusiness === null) return
        const now = new Date()
        setCurrentBusinessMenuPendingUpdates(0)
        setCurrentBusinessMenuUat(now)
        setBusinesses((prev) => {
            const pv: IBusiness[] = []
            for (let i = 0; i < prev.length; i++) {
                if (currentBusiness.uid !== prev[i].uid) {
                    pv.push(prev[i])
                    continue
                }
                pv.push({
                    ...prev[i],
                    menu_pending_updates: 0,
                    menu_uat: now,
                })
            }
            return pv
        })
    }

    const hydrateCurrentBusinessMenuPendingUpdates = (): void => {
        if (currentBusiness === null) {
            setCurrentBusinessMenuPendingUpdates(0)
            setCurrentBusinessMenuUat(null)
            return
        }
        setCurrentBusinessMenuPendingUpdates(currentBusiness.menu_pending_updates)
        setCurrentBusinessMenuUat(currentBusiness.menu_uat)
    }

    useEffect(hydrateCurrentBusinessMenuPendingUpdates, [currentBusiness])

    const isSuperAdmin = (): boolean => {
        if (client === null) return false
        return client.privileges.includes("superadmin")
    }

    return (
        <WrapperContext.Provider
            value={{
                client,
                setClient,
                isLoadingAuth,
                setIsLoadingAuth,
                businesses,
                setBusinesses,
                isLoadingBusinesses,
                setIsLoadingBusinesses,
                currentBusiness,
                setCurrentBusiness,
                isSuperAdmin,
                isOpenModalChooseBusinesses,
                setIsOpenModalChooseBusinesses,
                currentBusinessMenuPendingUpdates,
                addMenuChange,
                doForcedMenuUpdate,
                currentBusinessMenuUat,
            }}
        >
            <Wrapper>{children}</Wrapper>
        </WrapperContext.Provider>
    )
}

export default WrapperContextWrapper
