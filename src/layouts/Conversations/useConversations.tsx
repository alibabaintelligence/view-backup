import { useContext } from "react"
import { MessagesContext } from "@/context/Messages.context"
import {
    getMyBusinessCustomersEndpoint,
    IGetMyBusinessCustomersData,
} from "@/services/routes/businesses/businesses.routes"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { ConversationsContext } from "./Conversations.context"
import { MAX_NUMBER_OF_CUSTOMERS_PER_CALL } from "@/config/customers"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"

interface IUseConversationsRes {
    getMyBusinessCustomers: (search?: string) => void
}
interface IUseConversations {
    (): IUseConversationsRes
}

export const useConversations: IUseConversations = () => {
    const { addToastrMsg } = useContext(MessagesContext)
    const { currentBusiness } = useContext(WrapperContext)
    const {
        setConversations,
        setIsLoadingConversations,
        clearWhenChangeBusiness,
        clearWhenChangeConversation,

        pageConversations,
        canFetchMoreConversations,
        setIsLoadingMoreConversations,
    } = useContext(ConversationsContext)

    const mergeSmartCustomers = (data: IGetMyBusinessCustomersData): void => {
        setConversations((prev) => {
            const newCustomers: ICustomer[] = []

            const setOfUids = new Set<string>()

            for (let i = 0; i < prev.length; i++) {
                if (setOfUids.has(prev[i].uid)) continue

                setOfUids.add(prev[i].uid)
                newCustomers.push(prev[i])
            }

            for (let i = 0; i < data.customers.length; i++) {
                if (setOfUids.has(data.customers[i].uid)) continue

                setOfUids.add(data.customers[i].uid)
                newCustomers.push(data.customers[i])
            }

            return newCustomers
        })
    }

    const getMyBusinessCustomers = (search: string = "") => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            if (pageConversations.current === 0) {
                clearWhenChangeBusiness()
                setIsLoadingConversations(true)
                clearWhenChangeConversation()
            } else {
                setIsLoadingMoreConversations(true)
            }
            const [data, error] = await getMyBusinessCustomersEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    page: pageConversations.current,
                    search,
                },
            })
            setIsLoadingConversations(false)
            setIsLoadingMoreConversations(false)

            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            canFetchMoreConversations.current =
                data.customers.length >= MAX_NUMBER_OF_CUSTOMERS_PER_CALL

            mergeSmartCustomers(data)
        }
        void doFetch()
    }

    return {
        getMyBusinessCustomers,
    }
}
