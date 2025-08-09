import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import { MessagesContext } from "@/context/Messages.context"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import { IClient, TClientPrivileges } from "@/shared/interfaces/clients/clients.interfaces"
import { editClientEndpoint, IEditClientData } from "@/services/routes/clients/clients.admin.routes"

interface IUseModalEditClientRes {
    onSubmit: (e: FormEvent<HTMLFormElement>) => void
    linkedBusinesses: IBusiness[]
    setLinkedBusinesses: Dispatch<SetStateAction<IBusiness[]>>
    privileges: TClientPrivileges[]
    setPrivileges: Dispatch<SetStateAction<TClientPrivileges[]>>
    isLoading: boolean
    setIsLoading: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
}
interface IUseModalEditClient {
    (): IUseModalEditClientRes
}

export const useModalEditClient: IUseModalEditClient = () => {
    const [privileges, setPrivileges] = useState<TClientPrivileges[]>([])
    const [linkedBusinesses, setLinkedBusinesses] = useState<IBusiness[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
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
    }
}
