import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { MessagesContext } from "@/context/Messages.context"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import {
    INewBusinessData,
    IUpdateBusinessData,
    newBusinessEndpoint,
    updateBusinessEndpoint,
} from "@/services/routes/businesses/businesses.routes"
import { ENDPOINT_RESPONSE } from "@/shared/interfaces/endpoints.interfaces"
import build from "next/dist/build"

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
    isModeUpdate: boolean
    setIsModeUpdate: Dispatch<SetStateAction<boolean>>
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
    const [isModeUpdate, setIsModeUpdate] = useState<boolean>(false)
    const { addToastrMsg } = useContext(MessagesContext)
    const { setIsOpenModalNewBusiness, setAdminBusinesses, refBusinessToUpdate } =
        useContext(AdminContext)
    const [onError, setOnError] = useState<string | null>(null)

    const appendNewBusiness = (data: INewBusinessData) => {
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
    }

    const updateBusiness = (data: INewBusinessData) => {
        setAdminBusinesses((prev: IBusiness[]) => {
            const newBusinesses: IBusiness[] = []

            const setOfUids = new Set()

            for (let i = 0; i < prev.length; i++) {
                if (setOfUids.has(prev[i].uid)) continue
                setOfUids.add(prev[i].uid)

                if (prev[i].uid === data.business.uid) {
                    newBusinesses.push(data.business)
                    continue
                }

                newBusinesses.push(prev[i])
            }

            return newBusinesses
        })
    }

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
            setIsLoading(true)
            setOnError(null)
            try {
                const [data, error] = await new Promise<
                    ENDPOINT_RESPONSE<INewBusinessData | IUpdateBusinessData | null>
                >((resolve, reject) => {
                    if (isModeUpdate) {
                        if (refBusinessToUpdate.current === null) {
                            return reject("Hubo un error al actualizar el comercio")
                        }
                        const bodyOfUpdate = {
                            name_id: newNameId,
                            nickname: newName,
                            phone_country_code: newPhoneCountryCode,
                            phone_number: newPhone,
                            buid: refBusinessToUpdate.current.uid,
                        }

                        return resolve(
                            updateBusinessEndpoint({
                                body: bodyOfUpdate,
                            })
                        )
                    } else {
                        const bodyOfCreate = {
                            name_id: newNameId,
                            nickname: newName,
                            phone_country_code: newPhoneCountryCode,
                            phone_number: newPhone,
                        }

                        return resolve(
                            newBusinessEndpoint({
                                body: bodyOfCreate,
                            })
                        )
                    }
                })

                setIsLoading(false)
                if (error !== null) {
                    setOnError(error.message)
                    return
                }
                if (data === null) return

                if (isModeUpdate) {
                    updateBusiness(data)
                    addToastrMsg("Comercio editado con éxito", "success")
                } else {
                    appendNewBusiness(data)
                    addToastrMsg("Comercio creado con éxito", "success")
                }
                setIsOpenModalNewBusiness(false)
            } catch (error) {
                setOnError(error as string)
                setIsLoading(false)
            }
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
        isModeUpdate,
        setIsModeUpdate,
    }
}
