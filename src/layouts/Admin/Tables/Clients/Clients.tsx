import Table, { IColumn } from "../Components/Table/Table"
import { useAdminClients } from "./useAdminClients"
import { ReactElement, useContext, useEffect, useRef } from "react"
import { AdminContext } from "../../Admin.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import EditIcon from "@/components/Icons/pen"
import { IClient, TClientPrivileges } from "@/shared/interfaces/clients/clients.interfaces"

type TPillStatus = TClientPrivileges | "user"

interface EditComponentProps {
    onClick: () => any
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
    pill_status: TPillStatus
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
        sizePx: 150,
        dataType: "string",
        key: "pill_status",
    },
    {
        name: "Email",
        sizePx: "flex",
        dataType: "string",
        key: "email",
    },
    {
        name: "Nombre",
        sizePx: "flex",
        dataType: "string",
        key: "full_name",
    },
    {
        name: "Teléfono",
        sizePx: 250,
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

    const { adminClients, isLoadingAdminClients, setIsOpenModalNewClient, refClientToUpdate } =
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
        setIsOpenModalNewClient(true)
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
                pill_status: getPillStatus(adminClients[i]),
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
