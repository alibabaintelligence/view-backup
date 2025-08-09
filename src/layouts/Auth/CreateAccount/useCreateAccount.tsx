import { createAccountEndpoint } from "@/services/routes/clients/clients.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { WrapperContext } from "../../Wrapper/Wrapper.context"

interface IUseCreateAccountRes {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void
    email: string
    password: string
    firstName: string
    middleNames: string
    firstLastName: string
    otherLastNames: string
    phoneCountryCode: string
    phoneNumber: string
    setEmail: Dispatch<SetStateAction<string>>
    setPassword: Dispatch<SetStateAction<string>>
    setFirstName: Dispatch<SetStateAction<string>>
    setMiddleNames: Dispatch<SetStateAction<string>>
    setFirstLastName: Dispatch<SetStateAction<string>>
    setOtherLastNames: Dispatch<SetStateAction<string>>
    setPhoneCountryCode: Dispatch<SetStateAction<string>>
    setPhoneNumber: Dispatch<SetStateAction<string>>
    isLoading: boolean
    onError: string | null
}
interface IUseCreateAccount {
    (): IUseCreateAccountRes
}

export const useCreateAccount: IUseCreateAccount = () => {
    const { setClient } = useContext(WrapperContext)

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [firstName, setFirstName] = useState<string>("")
    const [middleNames, setMiddleNames] = useState<string>("")
    const [firstLastName, setFirstLastName] = useState<string>("")
    const [otherLastNames, setOtherLastNames] = useState<string>("")
    const [phoneCountryCode, setPhoneCountryCode] = useState<string>("")
    const [phoneNumber, setPhoneNumber] = useState<string>("")

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [onError, setOnError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        let errorOcurred: boolean = false

        if (email.trim() === "") {
            setOnError("Debes de llenar el correo")
            errorOcurred = true
        }

        if (password.trim() === "") {
            setOnError("Debes de llenar la contraseña")
            errorOcurred = true
        }

        if (firstName.trim() === "") {
            setOnError("Debes de llenar tu nombre")
            errorOcurred = true
        }

        if (firstLastName.trim() === "") {
            setOnError("Debes de llenar tu apellido")
            errorOcurred = true
        }

        if (phoneCountryCode.trim() === "") {
            setOnError("Debes de llenar el número de teléfono")
            errorOcurred = true
        }

        if (phoneNumber.trim() === "") {
            setOnError("Debes de llenar el número de teléfono")
            errorOcurred = true
        }

        if (errorOcurred) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [data, error] = await createAccountEndpoint({
                body: {
                    first_name: firstName,
                    middle_names: middleNames,
                    first_last_name: firstLastName,
                    other_last_names: otherLastNames,
                    email: email,
                    password: password,
                    phone_country_code: phoneCountryCode,
                    phone_number: phoneNumber,
                },
            })
            setIsLoading(false)

            if (error !== null) {
                setOnError(error.message)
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
        password,
        firstName,
        middleNames,
        firstLastName,
        otherLastNames,
        phoneCountryCode,
        phoneNumber,
        setEmail,
        setPassword,
        setFirstName,
        setMiddleNames,
        setFirstLastName,
        setOtherLastNames,
        setPhoneCountryCode,
        setPhoneNumber,
        isLoading,
        onError,
    }
}
