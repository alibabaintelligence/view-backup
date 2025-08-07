import DashboardLayout from "@/layouts/Dashboard/Dashboard"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useContext } from "react"

const DashboardAdmin = () => {
    const { client } = useContext(WrapperContext)

    if (client === null) return null

    return <DashboardLayout />
}
export default DashboardAdmin
