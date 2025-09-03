import JSONRenderer from "@/components/JSONRenderer/JSONRenderer"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useContext } from "react"

const Wansoft = () => {
    const { currentBusiness } = useContext(WrapperContext)

    return (
        <div>
            {currentBusiness?.wansoft_menu !== null ? (
                <>
                    <JSONRenderer>{JSON.parse(currentBusiness?.wansoft_menu || "{}")}</JSONRenderer>
                </>
            ) : (
                "Sin menú"
            )}
        </div>
    )
}

export default Wansoft
