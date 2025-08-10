import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { updateCustomerNameEndpoint } from "@/services/routes/customers/customers.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { ConversationsContext } from "../../../Conversations.context"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"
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
    const {
        currentConversation,
        setConversations,
        setIsOpenModalEditName,
        setCurrentConversation,
        currentConversationRef,
    } = useContext(ConversationsContext)
    const [onError, setOnError] = useState<string | null>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (newName.trim() === "") {
            setOnError("Debes de llenar el nombre")
            return
        }

        if (currentBusiness === null) return
        if (currentConversation === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            setOnError(null)
            const [data, error] = await updateCustomerNameEndpoint({
                body: {
                    new_name: newName,
                    buid: currentBusiness.uid,
                },
                urlArgs: {
                    custuid: currentConversation.uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return

            setConversations((prev: ICustomer[]) => {
                const newConversations: ICustomer[] = []

                const setOfUids = new Set()

                for (let i = 0; i < prev.length; i++) {
                    if (setOfUids.has(prev[i].uid)) continue

                    if (prev[i].uid === data.customer.uid) {
                        // is the updated one
                        newConversations.push(data.customer)
                        setOfUids.add(data.customer.uid)
                        continue
                    }

                    setOfUids.add(prev[i].uid)
                    newConversations.push(prev[i])
                }

                return newConversations
            })
            currentConversationRef.current = data.customer
            setCurrentConversation(data.customer)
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
