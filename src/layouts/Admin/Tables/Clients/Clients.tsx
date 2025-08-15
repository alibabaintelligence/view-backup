import Table, { IColumn } from "../../../../components/Table/Table"
import { useAdminClients } from "./useAdminClients"
import { ReactElement, useContext, useEffect, useRef } from "react"
import { AdminContext } from "../../Admin.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import EditIcon from "@/components/Icons/pen"
import { IClient, TClientPrivileges } from "@/shared/interfaces/clients/clients.interfaces"

type TPillStatus = TClientPrivileges | "user"

const MAP_PILL_STATUS = new Map<TPillStatus, string>()
MAP_PILL_STATUS.set("superadmin", "superadmin")
MAP_PILL_STATUS.set("user", "usuario")

interface EditComponentProps {
    onClick: () => any
}
interface PillComponentProps {
    pill: TPillStatus
}

interface IClientsTable
    extends Omit<
        IClient,
        | "phone_country_code"
        | "phone_number"
        | "first_name"
        | "middle_names"
        | "first_last_name"
        | "other_last_names"
        | "privileges"
    > {
    edit: {
        Component: ({ onClick }: EditComponentProps) => ReactElement
        props: EditComponentProps
    }
    full_name: string
    pill: {
        Component: ({ pill }: PillComponentProps) => ReactElement
        props: PillComponentProps
    }
}

const businessesTableColumns: IColumn<IClientsTable>[] = [
    {
        name: "ID",
        sizePx: 330,
        dataType: "uid",
        key: "uid",
    },
    {
        name: "Tipo",
        sizePx: 125,
        dataType: "component",
        key: "pill",
    },
    {
        name: "Nombre",
        sizePx: "flex",
        dataType: "string",
        key: "full_name",
        minSizePx: 283,
    },
    {
        name: "Email",
        sizePx: "flex",
        dataType: "string",
        key: "email",
        minSizePx: 283,
    },
    {
        name: "Teléfono",
        sizePx: 200,
        dataType: "string",
        key: "full_phone_number",
    },
    {
        name: "",
        sizePx: 30,
        dataType: "component",
        key: "edit",
    },
]

const Clients = () => {
    const { getAllClients } = useAdminClients()

    const { adminClients, isLoadingAdminClients, setIsOpenModalEditClient, refClientToUpdate } =
        useContext(AdminContext)

    const controller_getAllClients = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getAllClients.current) return
        controller_getAllClients.current = true

        if (adminClients.length > 0) return // Here is just first time

        getAllClients()

        // eslint-disable-next-line
    }, [])

    const editClient = (client: IClient): void => {
        refClientToUpdate.current = client
        setIsOpenModalEditClient(true)
    }

    const EditComponent = ({ onClick }: EditComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className="bg-base-200 hover:bg-base-200-active transition-colors h-[25px] w-[25px] rounded-md flex justify-center items-center"
            >
                <EditIcon width="12.5" height="12.5" className="fill-slate-200" />
            </button>
        )
    }

    const PillComponent = ({ pill }: PillComponentProps): ReactElement => {
        const getClasses = (): string => {
            let classes = "rounded-full px-3 py-[2px]"

            if (pill === "user") {
                classes += " bg-slate-700"
            }
            if (pill === "superadmin") {
                classes += " bg-pill-indigo-100"
            }

            return classes
        }

        return <div className={getClasses()}>{MAP_PILL_STATUS.get(pill)}</div>
    }

    const getClientFullName = (client: IClient): string => {
        let name = ""
        name += client.first_name

        if (client.middle_names !== null) {
            name += ` ${client.middle_names}`
        }

        name += ` ${client.first_last_name}`

        if (client.other_last_names !== null) {
            name += ` ${client.other_last_names}`
        }

        return name
    }

    const getPillStatus = (client: IClient): TPillStatus => {
        if (client.privileges.includes("superadmin")) return "superadmin"
        return "user"
    }

    const parseData = (): IClientsTable[] => {
        const parsed: IClientsTable[] = []

        for (let i = 0; i < adminClients.length; i++) {
            parsed.push({
                uid: adminClients[i].uid,
                email: adminClients[i].email,
                full_name: getClientFullName(adminClients[i]),
                full_phone_number: `+${adminClients[i].phone_country_code} ${formatPhoneNumber(adminClients[i].phone_number)}`,
                pill: {
                    Component: PillComponent,
                    props: {
                        pill: getPillStatus(adminClients[i]),
                    },
                },
                edit: {
                    Component: EditComponent,
                    props: {
                        onClick: () => {
                            editClient(adminClients[i])
                        },
                    },
                },
            })
        }

        return parsed
    }

    return (
        <div className="mt-4 h-full w-full">
            <Table<IClientsTable>
                id="table-clients"
                rows={parseData()}
                columns={businessesTableColumns}
                isLoading={isLoadingAdminClients}
            />
        </div>
    )
}
export default Clients
