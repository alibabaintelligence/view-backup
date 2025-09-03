import JSONRenderer from "@/components/JSONRenderer/JSONRenderer"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useContext } from "react"

const Wansoft = () => {
    const { currentBusiness } = useContext(WrapperContext)

    const getParsedWansoft = (): string => {
        try {
            const p = JSON.parse(currentBusiness?.wansoft_menu || "{}")
            if (typeof p !== "string") return currentBusiness?.wansoft_menu || "{}"
            return p
        } catch {
            return "{}"
        }
    }

    return (
        <div className="text-[.8rem] pr-[20px]">
            {currentBusiness?.wansoft_menu !== null ? (
                <>
                    <JSONRenderer>{getParsedWansoft()}</JSONRenderer>
                </>
            ) : (
                "Sin menú"
            )}
        </div>
    )
}

export default Wansoft
