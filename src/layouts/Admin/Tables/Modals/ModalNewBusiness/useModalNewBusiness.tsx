import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { MessagesContext } from "@/context/Messages.context"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import { newBusinessEndpoint } from "@/services/routes/businesses/businesses.routes"

interface IUseModalNewBusinessRes {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void
    newNameId: string
    setNewNameId: Dispatch<SetStateAction<string>>
    newName: string
    setNewName: Dispatch<SetStateAction<string>>
    newPhoneCountryCode: string
    setNewPhoneCountryCode: Dispatch<SetStateAction<string>>
    newPhone: string
    setNewPhone: Dispatch<SetStateAction<string>>
    isLoading: boolean
    setIsLoading: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
}
interface IUseModalNewBusiness {
    (): IUseModalNewBusinessRes
}

export const useModalNewBusiness: IUseModalNewBusiness = () => {
    const [newNameId, setNewNameId] = useState<string>("")
    const [newName, setNewName] = useState<string>("")
    const [newPhoneCountryCode, setNewPhoneCountryCode] = useState<string>("")
    const [newPhone, setNewPhone] = useState<string>("")

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const { addToastrMsg } = useContext(MessagesContext)
    const { setIsOpenModalNewBusiness, setAdminBusinesses } = useContext(AdminContext)
    const [onError, setOnError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (newNameId.trim() === "") {
            setOnError("Debes de llenar el nombre único")
            return
        }
        if (newName.trim() === "") {
            setOnError("Debes de llenar el nombre")
            return
        }
        if (newPhoneCountryCode.trim() === "") {
            setOnError("Debes de llenar el código de país")
            return
        }
        if (newPhone.trim() === "") {
            setOnError("Debes de llenar el teléfono")
            return
        }

        const doFetch = async (): Promise<void> => {
            const body = {
                name_id: newNameId,
                nickname: newName,
                phone_country_code: newPhoneCountryCode,
                phone_number: newPhone,
            }

            setIsLoading(true)
            setOnError(null)
            const [data, error] = await newBusinessEndpoint({
                body,
            })
            setIsLoading(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return

            setAdminBusinesses((prev: IBusiness[]) => {
                const newBusinesses: IBusiness[] = []

                const setOfUids = new Set()

                newBusinesses.push(data.business)
                setOfUids.add(data.business.uid)

                for (let i = 0; i < prev.length; i++) {
                    if (setOfUids.has(prev[i].uid)) continue
                    setOfUids.add(prev[i].uid)
                    newBusinesses.push(prev[i])
                }

                return newBusinesses
            })
            addToastrMsg("Comercio creado con éxito", "success")
            setIsOpenModalNewBusiness(false)
        }
        void doFetch()
    }

    return {
        onSubmit,
        newNameId,
        setNewNameId,
        newName,
        setNewName,
        newPhoneCountryCode,
        setNewPhoneCountryCode,
        newPhone,
        setNewPhone,
        isLoading,
        setIsLoading,
        onError,
        setOnError,
    }
}
