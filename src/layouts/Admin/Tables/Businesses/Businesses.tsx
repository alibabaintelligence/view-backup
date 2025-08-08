import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"
import Table, { IColumn } from "../Components/Table/Table"
import { useAdminBusiness } from "./useAdminBusinesses"
import { useContext, useEffect, useRef } from "react"
import { AdminContext } from "../../Admin.context"
import { formatPhoneNumber } from "@/shared/utils/phones"

interface IBusinessTable extends Omit<IBusiness, "phone_country_code" | "phone_number"> {}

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
    },
    {
        name: "Nombre",
        sizePx: "flex",
        dataType: "string",
        key: "nickname",
    },
    {
        name: "Teléfono",
        sizePx: 250,
        dataType: "string",
        key: "full_phone_number",
    },
]

const Businesses = () => {
    const { getAllBusinesses } = useAdminBusiness()

    const { adminBusinesses, isLoadingAdminBusinesses } = useContext(AdminContext)

    const controller_getAllBusinesses = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getAllBusinesses.current) return
        controller_getAllBusinesses.current = true

        if (adminBusinesses.length > 0) return // Here is just first time

        getAllBusinesses()

        // eslint-disable-next-line
    }, [])

    const parseData = (): IBusinessTable[] => {
        const parsed: IBusinessTable[] = []

        for (let i = 0; i < adminBusinesses.length; i++) {
            parsed.push({
                nickname: adminBusinesses[i].nickname,
                uid: adminBusinesses[i].uid,
                full_phone_number: `+${adminBusinesses[i].phone_country_code} ${formatPhoneNumber(adminBusinesses[i].phone_number)}`,
                name_id: adminBusinesses[i].name_id,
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
