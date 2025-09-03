import { FormEvent, useContext, useState } from "react"
import { AgentsContext } from "../Agents.context"
import {
    updateAgentActiveEndpoint,
    updateMaxCancelEndpoint,
} from "@/services/routes/agents/agents.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { MessagesContext } from "@/context/Messages.context"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"

interface IActiveCancelRes {
    isLoading: boolean
    updateAgentActive: (e: FormEvent<HTMLFormElement>) => void
}

interface IActiveCancel {
    (): IActiveCancelRes
}

export const useActiveCancel: IActiveCancel = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { isAgentActive } = useContext(AgentsContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness, setCurrentBusiness, setBusinesses } = useContext(WrapperContext)

    const updateAgentActive = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await updateAgentActiveEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    agent_on_service: isAgentActive,
                },
            })
            setIsLoading(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
            }

            setCurrentBusiness((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    is_active: isAgentActive,
                }
            })
            setBusinesses((prev) => {
                const np: IBusiness[] = []

                for (let i = 0; i < prev.length; i++) {
                    if (prev[i].uid !== currentBusiness.uid) {
                        np.push(prev[i])
                        continue
                    }
                    np.push({
                        ...prev[i],
                        is_active: isAgentActive,
                    })
                }

                return np
            })
        }
        void doFetch()
    }

    return {
        isLoading,
        updateAgentActive,
    }
}
