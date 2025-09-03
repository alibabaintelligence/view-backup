import { useContext, useState } from "react"
import { updateAgentScheduleEndpoint } from "@/services/routes/agents/agents.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { MessagesContext } from "@/context/Messages.context"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"

interface IUseAgentScheduleRes {
    isLoading: boolean
    updateSchedule: (parsedSchedule: string) => void
}

interface IUseAgentSchedule {
    (): IUseAgentScheduleRes
}

export const useAgentSchedule: IUseAgentSchedule = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness, setCurrentBusiness, setBusinesses } = useContext(WrapperContext)

    const updateSchedule = (parsedSchedule: string): void => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await updateAgentScheduleEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    schedule: parsedSchedule,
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
                    schedule: parsedSchedule,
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
                        schedule: parsedSchedule,
                    })
                }

                return np
            })
        }
        void doFetch()
    }

    return {
        isLoading,
        updateSchedule,
    }
}
