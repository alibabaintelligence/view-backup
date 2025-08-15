import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { updateCustomerNameEndpoint } from "@/services/routes/customers/customers.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { CallsContext } from "../../../../Calls.context"
import { MessagesContext } from "@/context/Messages.context"

interface IUseModalEditNameRes {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void
    newName: string
    setNewName: Dispatch<SetStateAction<string>>
    isLoading: boolean
    onError: string | null
    setIsLoading: Dispatch<SetStateAction<boolean>>
    setOnError: Dispatch<SetStateAction<string | null>>
}
interface IUseModalEditName {
    (): IUseModalEditNameRes
}

export const useModalEditName: IUseModalEditName = () => {
    const [newName, setNewName] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const { currentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { selectedCompleteCall, setIsOpenModalEditName, setSelectedCompleteCall } =
        useContext(CallsContext)
    const [onError, setOnError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (newName.trim() === "") {
            setOnError("Debes de llenar el nombre")
            return
        }

        if (currentBusiness === null) return
        if (selectedCompleteCall === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            setOnError(null)
            const [data, error] = await updateCustomerNameEndpoint({
                body: {
                    new_name: newName,
                    buid: currentBusiness.uid,
                },
                urlArgs: {
                    custuid: selectedCompleteCall.custuid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return

            setSelectedCompleteCall((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    customer_name: data.customer.name,
                }
            })
            addToastrMsg("Nombre actualizado con éxito", "success")
            setIsOpenModalEditName(false)
        }
        void doFetch()
    }

    return {
        onSubmit,
        newName,
        setNewName,
        isLoading,
        onError,
        setIsLoading,
        setOnError,
    }
}
