import Table, { IColumn } from "@/components/Table/Table"
import { useCallsClients } from "./useCallsClients"
import { ReactElement, useContext, useEffect, useRef } from "react"
import { CallsContext } from "../Calls.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import EyeIcon from "@/components/Icons/eye"
import { ICallReduced } from "@/shared/interfaces/calls/calls.interfaces"
import { getCompleteDateForConversations } from "@/shared/utils/dates"
import { ICallMessage } from "../useWebSocketsCalls"

interface ViewComponentProps {
    onClick: () => any
}

interface ICallsTable
    extends Omit<ICallReduced, "customer_phone_country_code" | "customer_phone_number"> {
    view: {
        Component: ({ onClick }: ViewComponentProps) => ReactElement
        props: ViewComponentProps
    }
}

const businessesTableColumns: IColumn<ICallsTable>[] = [
    {
        name: "ID",
        sizePx: 330,
        dataType: "uid",
        key: "uid",
    },
    {
        name: "Creada el",
        sizePx: 230,
        dataType: "string",
        key: "cat",
    },
    {
        name: "Nombre del cliente",
        sizePx: "flex",
        dataType: "string",
        key: "customer_name",
    },
    {
        name: "Teléfono",
        sizePx: 250,
        dataType: "string",
        key: "customer_full_phone_number",
    },
    {
        name: "¿Finalizada?",
        sizePx: 150,
        dataType: "boolean",
        key: "is_call_finalized",
    },
    {
        name: "¿Vista?",
        sizePx: 150,
        dataType: "boolean",
        key: "seen",
    },
    {
        name: "",
        sizePx: 30,
        dataType: "component",
        key: "view",
    },
]

const Clients = () => {
    const { getMyBusinessCall } = useCallsClients()

    const {
        allCalls,
        isLoadingGetAllCalls,
        socketMessages,
        setOfSocketMessagesUidReviewed,
        setAllCalls,
    } = useContext(CallsContext)

    const controller_getMyBusinessCall = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getMyBusinessCall.current) return
        controller_getMyBusinessCall.current = true

        if (allCalls.length > 0) return // Here is just first time

        getMyBusinessCall()

        // eslint-disable-next-line
    }, [])

    const addIntoCurrList = (msg: ICallMessage): void => {
        if (msg.event === "call_created") {
            setAllCalls((prev) => [msg.call, ...prev])
        } else if (msg.event === "call_content_created") {
            setAllCalls((prev) => {
                const nc: ICallReduced[] = []

                for (let i = 0; i < prev.length; i++) {
                    if (prev[i].uid !== msg.call_uid) {
                        nc.push(prev[i])
                        continue
                    }

                    nc.push({
                        ...prev[i],
                        is_call_finalized: true,
                    })
                }

                return nc
            })
        }
    }

    useEffect(() => {
        if (socketMessages.length === 0) return
        for (let i = 0; i < socketMessages.length; i++) {
            if (setOfSocketMessagesUidReviewed.current.has(socketMessages[i].uid)) continue

            const msg = socketMessages[i]
            setOfSocketMessagesUidReviewed.current.add(msg.uid)
            addIntoCurrList(msg)
        }

        // eslint-disable-next-line
    }, [socketMessages])

    const ViewComponent = ({ onClick }: ViewComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className="bg-base-200 hover:bg-base-200-active transition-colors h-[25px] w-[25px] rounded-md flex justify-center items-center"
            >
                <EyeIcon width="12.5" height="12.5" className="fill-slate-200" />
            </button>
        )
    }

    const getClientFullPhoneNumber = (c: ICallReduced): string => {
        const phone_country_code = c.customer_phone_country_code
        const phone_number = c.customer_phone_number

        if (phone_country_code === null || phone_number === null) return "---"

        return `+${phone_country_code} ${formatPhoneNumber(phone_number)}`
    }

    const parseData = (): ICallsTable[] => {
        const parsed: ICallsTable[] = []

        for (let i = 0; i < allCalls.length; i++) {
            parsed.push({
                cat: getCompleteDateForConversations(allCalls[i].cat).text as any,
                uid: allCalls[i].uid,
                is_call_finalized: allCalls[i].is_call_finalized,
                seen: allCalls[i].seen,
                customer_name: allCalls[i].customer_name ? allCalls[i].customer_name : "---",
                customer_full_phone_number: getClientFullPhoneNumber(allCalls[i]),
                view: {
                    Component: ViewComponent,
                    props: {
                        onClick: () => {
                            console.log("view")
                        },
                    },
                },
            })
        }

        return parsed
    }

    return (
        <div className="mt-4 h-full w-full">
            <Table<ICallsTable>
                id="table-calls-clients"
                rows={parseData()}
                columns={businessesTableColumns}
                isLoading={isLoadingGetAllCalls}
            />
        </div>
    )
}
export default Clients
