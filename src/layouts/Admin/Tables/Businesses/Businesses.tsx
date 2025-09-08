import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import Table, { IColumn } from "../../../../components/Table/Table"
import { useAdminBusiness } from "./useAdminBusinesses"
import { ReactElement, useContext, useEffect, useRef } from "react"
import { AdminContext } from "../../Admin.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import EditIcon from "@/components/Icons/pen"
import RefreshIcon from "@/components/Icons/repeat"
import { ButtonLoader } from "@/components/Button/Button"

interface EditComponentProps {
    onClick: () => any
}
interface UpdateComponentProps {
    buid: string
}

interface IBusinessTable extends Omit<IBusiness, "phone_country_code" | "phone_number"> {
    edit: {
        Component: ({ onClick }: EditComponentProps) => ReactElement
        props: EditComponentProps
    }
    update: {
        Component: ({ buid }: UpdateComponentProps) => ReactElement
        props: UpdateComponentProps
    }
}

const businessesTableColumns: IColumn<IBusinessTable>[] = [
    {
        name: "ID",
        sizePx: 330,
        dataType: "uid",
        key: "uid",
    },
    {
        name: "Nombre único",
        sizePx: "flex",
        dataType: "string",
        key: "name_id",
        minSizePx: 208,
    },
    {
        name: "Nombre",
        sizePx: "flex",
        dataType: "string",
        key: "nickname",
        minSizePx: 208,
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
        key: "update",
    },
    {
        name: "",
        sizePx: 30,
        dataType: "component",
        key: "edit",
    },
]

const Businesses = () => {
    const { getAllBusinesses, isLoadingUpdateBusinesses, updateBusinesses } = useAdminBusiness()

    const {
        adminBusinesses,
        isLoadingAdminBusinesses,
        setIsOpenModalNewBusiness,
        refBusinessToUpdate,
    } = useContext(AdminContext)

    const controller_getAllBusinesses = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getAllBusinesses.current) return
        controller_getAllBusinesses.current = true

        if (adminBusinesses.length > 0) return // Here is just first time

        getAllBusinesses()

        // eslint-disable-next-line
    }, [])

    const editBusiness = (business: IBusiness): void => {
        refBusinessToUpdate.current = business
        setIsOpenModalNewBusiness(true)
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

    const UpdateComponent = ({ buid }: UpdateComponentProps): ReactElement => {
        const updateBusiness = (): void => {
            updateBusinesses(buid)
        }

        const amILoader =
            isLoadingUpdateBusinesses === null ? false : isLoadingUpdateBusinesses === buid

        return (
            <button
                onClick={updateBusiness}
                className="bg-indigo-800 hover:bg-base-200-active transition-colors h-[25px] w-[25px] rounded-md flex justify-center items-center"
            >
                {amILoader && (
                    <div className="scale-[.8]">
                        <ButtonLoader type="primary" size="sm" />
                    </div>
                )}
                {!amILoader && (
                    <RefreshIcon width="12.5" height="12.5" className="fill-slate-200" />
                )}
            </button>
        )
    }

    const parseData = (): IBusinessTable[] => {
        const parsed: IBusinessTable[] = []

        for (let i = 0; i < adminBusinesses.length; i++) {
            parsed.push({
                nickname: adminBusinesses[i].nickname,
                wansoft_menu: adminBusinesses[i].wansoft_menu,
                is_active: adminBusinesses[i].is_active,
                schedule: adminBusinesses[i].schedule,
                max_whatsapp_cancel_time: adminBusinesses[i].max_whatsapp_cancel_time,
                uid: adminBusinesses[i].uid,
                full_phone_number: `+${adminBusinesses[i].phone_country_code} ${formatPhoneNumber(adminBusinesses[i].phone_number)}`,
                name_id: adminBusinesses[i].name_id,
                menu_pending_updates: adminBusinesses[i].menu_pending_updates,
                menu_uat: adminBusinesses[i].menu_uat,
                edit: {
                    Component: EditComponent,
                    props: {
                        onClick: () => {
                            editBusiness(adminBusinesses[i])
                        },
                    },
                },
                update: {
                    Component: UpdateComponent,
                    props: {
                        buid: adminBusinesses[i].uid,
                    },
                },
            })
        }

        return parsed
    }

    return (
        <div className="mt-4 h-full w-full">
            <Table<IBusinessTable>
                id="table-businesses"
                rows={parseData()}
                columns={businessesTableColumns}
                isLoading={isLoadingAdminBusinesses}
            />
        </div>
    )
}
export default Businesses
