import { FormEvent, useContext, useState } from "react"
import { AgentsContext } from "../Agents.context"
import { updateMaxCancelEndpoint } from "@/services/routes/agents/agents.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { MessagesContext } from "@/context/Messages.context"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"

interface IUseMaxCancelRes {
    isLoading: boolean
    updateMaxCancel: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseMaxCancel {
    (): IUseMaxCancelRes
}

export const useMaxCancel: IUseMaxCancel = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { maxCancel } = useContext(AgentsContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness, setCurrentBusiness, setBusinesses } = useContext(WrapperContext)

    const updateMaxCancel = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await updateMaxCancelEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    max_cancel_time: parseInt(maxCancel),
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
                    max_whatsapp_cancel_time: parseInt(maxCancel),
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
                        max_whatsapp_cancel_time: parseInt(maxCancel),
                    })
                }

                return np
            })
        }
        void doFetch()
    }

    return {
        isLoading,
        updateMaxCancel,
    }
}
