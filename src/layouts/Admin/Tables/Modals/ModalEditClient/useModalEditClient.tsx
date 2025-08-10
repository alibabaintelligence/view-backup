import { Dispatch, FormEvent, RefObject, SetStateAction, useContext, useRef, useState } from "react"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { MessagesContext } from "@/context/Messages.context"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import { IClient, TClientPrivileges } from "@/shared/interfaces/clients/clients.interfaces"
import {
    editClientEndpoint,
    getClientInfoEndpoint,
    IEditClientData,
    IGetClientInfoData,
} from "@/services/routes/clients/clients.admin.routes"
import { ISpecialBusiness } from "./ModelEditClient.types"

interface IUseModalEditClientRes {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void
    linkedBusinesses: ISpecialBusiness[]
    setLinkedBusinesses: Dispatch<SetStateAction<ISpecialBusiness[]>>
    privileges: TClientPrivileges[]
    setPrivileges: Dispatch<SetStateAction<TClientPrivileges[]>>
    isLoading: boolean
    setIsLoading: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    isLoadingDetailedInfo: boolean
    setIsLoadingDetailedInfo: Dispatch<SetStateAction<boolean>>
    getDetailedInfo: () => void
    dataSnapShot: RefObject<IGetClientInfoData | null>
}
interface IUseModalEditClient {
    (): IUseModalEditClientRes
}

export const useModalEditClient: IUseModalEditClient = () => {
    const [privileges, setPrivileges] = useState<TClientPrivileges[]>([])
    const [linkedBusinesses, setLinkedBusinesses] = useState<ISpecialBusiness[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const dataSnapShot = useRef<IGetClientInfoData | null>(null)
    const [isLoadingDetailedInfo, setIsLoadingDetailedInfo] = useState<boolean>(true)
    const { addToastrMsg } = useContext(MessagesContext)

    const { setIsOpenModalEditClient, setAdminClients, refClientToUpdate } =
        useContext(AdminContext)
    const [onError, setOnError] = useState<string | null>(null)

    const updateClient = (data: IEditClientData) => {
        setAdminClients((prev: IClient[]) => {
            const newClients: IClient[] = []
            const setOfUids = new Set()

            for (let i = 0; i < prev.length; i++) {
                if (setOfUids.has(prev[i].uid)) continue
                setOfUids.add(prev[i].uid)

                if (prev[i].uid === data.client.uid) {
                    newClients.push(data.client)
                    continue
                }

                newClients.push(prev[i])
            }

            return newClients
        })
    }

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const doFetch = async (): Promise<void> => {
            if (refClientToUpdate.current === null) return
            setIsLoading(true)
            setOnError(null)
            const [data, error] = await editClientEndpoint({
                body: {
                    privileges: privileges,
                    linked_businesses_uid: linkedBusinesses.map((v: IBusiness) => {
                        return v.uid
                    }),
                },
                urlArgs: {
                    cuid: refClientToUpdate.current.uid,
                },
            })
            setIsLoading(false)

            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return

            updateClient(data)
            addToastrMsg("Cliente editado con éxito", "success")
            setIsOpenModalEditClient(false)
        }
        void doFetch()
    }

    const getDetailedInfo = () => {
        const doFetch = async (): Promise<void> => {
            if (refClientToUpdate.current === null) return
            setIsLoadingDetailedInfo(true)
            setOnError(null)
            const [data, error] = await getClientInfoEndpoint({
                urlArgs: {
                    cuid: refClientToUpdate.current.uid,
                },
            })
            setIsLoadingDetailedInfo(false)

            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return

            setPrivileges(data.info.privileges)
            const parsedBusinessess = data.info.businesses.map((value: IBusiness) => {
                return {
                    ...value,
                    is_new: false,
                }
            })

            dataSnapShot.current = data
            dataSnapShot.current.info.businesses = parsedBusinessess
            setLinkedBusinesses(parsedBusinessess)
        }
        void doFetch()
    }

    return {
        onSubmit,
        linkedBusinesses,
        setLinkedBusinesses,
        privileges,
        setPrivileges,
        isLoading,
        setIsLoading,
        onError,
        setOnError,
        isLoadingDetailedInfo,
        setIsLoadingDetailedInfo,
        getDetailedInfo,
        dataSnapShot,
    }
}
