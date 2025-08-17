import styles from "./Clients.module.css"
import Table, { IColumn } from "@/components/Table/Table"
import { useCallsClients } from "./useCallsClients"
import { ReactElement, useContext, useEffect, useRef } from "react"
import { CallsContext } from "../Calls.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import EyeIcon from "@/components/Icons/eye"
import { ICallReduced } from "@/shared/interfaces/calls/calls.interfaces"
import { getCompleteDateForConversations } from "@/shared/utils/dates"
import { ICallMessage } from "../useWebSocketsCalls"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

interface FinalizedComponentProps {
    is_call_finalized: boolean
}
interface SeenComponentProps {
    seen: boolean
    is_call_finalized: boolean
}
interface ViewComponentProps {
    is_call_finalized: boolean
    onClick: () => any
}

interface ICallsTable
    extends Omit<
        ICallReduced,
        "customer_phone_country_code" | "customer_phone_number" | "is_call_finalized" | "seen"
    > {
    is_call_finalized: {
        Component: ({}: FinalizedComponentProps) => ReactElement
        props: FinalizedComponentProps
    }
    seen: {
        Component: ({}: SeenComponentProps) => ReactElement
        props: SeenComponentProps
    }
    view: {
        Component: ({}: ViewComponentProps) => ReactElement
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
        sizePx: 200,
        dataType: "string",
        key: "cat",
    },
    {
        name: "Nombre del cliente",
        sizePx: "flex",
        dataType: "string",
        key: "customer_name",
        minSizePx: 175,
    },
    {
        name: "Teléfono",
        sizePx: 250,
        dataType: "string",
        key: "customer_full_phone_number",
    },
    {
        name: "¿Finalizada?",
        sizePx: 130,
        dataType: "component",
        key: "is_call_finalized",
    },
    {
        name: "¿Vista?",
        sizePx: 130,
        dataType: "component",
        key: "seen",
    },
    {
        name: "",
        sizePx: 35,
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
        setSelectedCallUid,
    } = useContext(CallsContext)

    const { currentBusiness } = useContext(WrapperContext)

    const controller_getMyBusinessCall = useRef<string | null>(null)

    useEffect(() => {
        if (currentBusiness === null) return

        if (
            controller_getMyBusinessCall.current !== null &&
            controller_getMyBusinessCall.current === currentBusiness.uid
        )
            return

        controller_getMyBusinessCall.current = currentBusiness.uid

        getMyBusinessCall()

        // eslint-disable-next-line
    }, [currentBusiness])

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

                    nc.push(msg.call)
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

    const ViewComponent = ({ onClick, is_call_finalized }: ViewComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`${is_call_finalized ? "" : "cursor-not-allowed"} bg-base-200 hover:bg-base-200-active transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                <EyeIcon width="15px" height="15px" className={styles.eye} />
            </button>
        )
    }

    const FinalizedComponent = ({ is_call_finalized }: FinalizedComponentProps): ReactElement => {
        return (
            <div
                className={`py-[2px] px-4 rounded-full ${is_call_finalized ? "bg-emerald-600" : "bg-slate-600"} text-[.8rem]`}
            >
                {is_call_finalized ? "Sí" : "En proceso..."}
            </div>
        )
    }

    const SeenComponent = ({ seen, is_call_finalized }: SeenComponentProps): ReactElement => {
        const getStatus = (): "yes" | "available" | "waiting" => {
            if (seen) return "yes"
            if (!seen && is_call_finalized) return "available"
            return "waiting"
        }

        return (
            <div
                className={`py-[2px] px-4 rounded-full ${getStatus() === "yes" && "bg-emerald-600"} ${getStatus() === "available" && "bg-cyan-900"} ${getStatus() === "waiting" && "bg-slate-600"} text-[.8rem]`}
            >
                {getStatus() === "yes" && "Sí"}
                {getStatus() === "available" && "Disponible"}
                {getStatus() === "waiting" && "En espera..."}
            </div>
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
                is_call_finalized: {
                    Component: FinalizedComponent,
                    props: {
                        is_call_finalized: allCalls[i].is_call_finalized,
                    },
                },
                seen: {
                    Component: SeenComponent,
                    props: {
                        seen: allCalls[i].seen,
                        is_call_finalized: allCalls[i].is_call_finalized,
                    },
                },
                customer_name: allCalls[i].customer_name ? allCalls[i].customer_name : "---",
                customer_full_phone_number: getClientFullPhoneNumber(allCalls[i]),
                view: {
                    Component: ViewComponent,
                    props: {
                        is_call_finalized: allCalls[i].is_call_finalized,
                        onClick: () => {
                            if (!allCalls[i].is_call_finalized) return
                            setSelectedCallUid(allCalls[i].uid)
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
