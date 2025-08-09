import { logInEndpoint } from "@/services/routes/clients/clients.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { WrapperContext } from "../../Wrapper/Wrapper.context"

interface IUseLogInRes {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void

    email: string
    setEmail: Dispatch<SetStateAction<string>>
    password: string
    setPassword: Dispatch<SetStateAction<string>>
    isLoading: boolean
    onErrorEmail: string | null
    onErrorPassword: string | null
}
interface IUseLogIn {
    (): IUseLogInRes
}

export const useLogIn: IUseLogIn = () => {
    const { setClient } = useContext(WrapperContext)

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [onErrorEmail, setOnErrorEmail] = useState<string | null>(null)
    const [onErrorPassword, setOnErrorPassword] = useState<string | null>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        let errorOcurred: boolean = false

        if (email.trim() === "") {
            setOnErrorEmail("Debes de llenar el correo")
            errorOcurred = true
        }

        if (password.trim() === "") {
            setOnErrorPassword("Debes de llenar la contraseña")
            errorOcurred = true
        }

        if (errorOcurred) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [data, error] = await logInEndpoint({
                body: {
                    email,
                    password,
                },
            })
            setIsLoading(false)

            if (error !== null) {
                setOnErrorEmail(error.message)
                setOnErrorPassword(error.message)
                return
            }
            if (data === null) return
            setClient(data.client)
        }
        void doFetch()
    }

    return {
        onSubmit,
        email,
        setEmail,
        password,
        setPassword,
        isLoading,
        onErrorEmail,
        onErrorPassword,
    }
}
