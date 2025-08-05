import AuthLayout from "@/layouts/Auth/Auth"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useContext } from "react"

const Home = () => {
    const { client } = useContext(WrapperContext)

    if (client !== null) return null

    return <AuthLayout />
}
export default Home
