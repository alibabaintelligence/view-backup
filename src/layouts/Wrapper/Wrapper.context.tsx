import { createContext, Dispatch, SetStateAction, useState } from "react"
import Wrapper from "./Wrapper"
import { IClient } from "@/shared/interfaces/clients/clients.interfaces"

export const WrapperContext = createContext<IWrapperContext>({} as IWrapperContext)

interface IWrapperContext {
    client: IClient | null
    setClient: Dispatch<SetStateAction<IClient | null>>
    isLoadingAuth: boolean
    setIsLoadingAuth: Dispatch<SetStateAction<boolean>>
}

interface Props {
    children: any
}

const WrapperContextWrapper = ({ children }: Props) => {
    const [client, setClient] = useState<IClient | null>(null)
    const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true)

    return (
        <WrapperContext.Provider
            value={{
                client,
                setClient,
                isLoadingAuth,
                setIsLoadingAuth,
            }}
        >
            <Wrapper>{children}</Wrapper>
        </WrapperContext.Provider>
    )
}

export default WrapperContextWrapper
