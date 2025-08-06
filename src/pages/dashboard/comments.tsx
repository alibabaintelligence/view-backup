import DashboardLayout from "@/layouts/Dashboard/Dashboard"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useContext } from "react"

const DashboardComments = () => {
    const { client } = useContext(WrapperContext)

    if (client === null) return null

    return <DashboardLayout />
}
export default DashboardComments
