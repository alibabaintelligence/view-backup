import { logInEndpoint } from "@/services/routes/clients/clients.routes"
import { Dispatch, FormEvent, SetStateAction, useState } from "react"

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

    const [onError, setOnError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (newName.trim() === "") {
            setOnError("Debes de llenar el nombre")
            return
        }

        const doFetch = async (): Promise<void> => {
            // setIsLoading(true)
            // const [data, error] = await logInEndpoint({
            //     // body: {
            //     // },
            // })
            // setIsLoading(false)
            // if (error !== null) {
            //     setOnError(error.message)
            //     return
            // }
            // if (data === null) return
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
