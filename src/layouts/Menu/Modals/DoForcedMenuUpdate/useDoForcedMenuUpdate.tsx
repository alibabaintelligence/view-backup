import { doForceMenuUpdateEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { MessagesContext } from "@/context/Messages.context"
import { MenuContext } from "../../Menu.context"

interface IUseDoForcedMenuUpdateRes {
    isLoading: boolean
    setIsLoading: Dispatch<SetStateAction<boolean>>
    doForceMenuUpdate: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseDoForcedMenuUpdate {
    (): IUseDoForcedMenuUpdateRes
}

export const useDoForcedMenuUpdate: IUseDoForcedMenuUpdate = () => {
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness, doForcedMenuUpdate } = useContext(WrapperContext)
    const { setIsDoForcedMenuUpdateModalOpen } = useContext(MenuContext)

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const doForceMenuUpdate = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await doForceMenuUpdateEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
            })
            setIsLoading(false)
            setIsDoForcedMenuUpdateModalOpen(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            doForcedMenuUpdate()
            addToastrMsg("Menú actualizado a agentes con éxito", "success")
        }
        void doFetch()
    }

    return {
        isLoading,
        setIsLoading,
        doForceMenuUpdate,
    }
}
