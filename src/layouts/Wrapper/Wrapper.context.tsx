import { createContext, Dispatch, SetStateAction, useState } from "react"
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
}

interface Props {
    children: any
}

const WrapperContextWrapper = ({ children }: Props) => {
    const [client, setClient] = useState<IClient | null>(null)
    const [businesses, setBusinesses] = useState<IBusiness[]>([])
    const [currentBusiness, setCurrentBusiness] = useState<IBusiness | null>(null)
    const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true)
    const [isLoadingBusinesses, setIsLoadingBusinesses] = useState<boolean>(true)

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
            }}
        >
            <Wrapper>{children}</Wrapper>
        </WrapperContext.Provider>
    )
}

export default WrapperContextWrapper
