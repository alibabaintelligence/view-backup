import InfoIcon from "@/components/Icons/circle-info"
import { useContext } from "react"
import { AgentsContext } from "../Agents.context"
import Button from "@/components/Button/Button"
import { useActiveCancel } from "./useActiveCancel"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import Switch from "@/components/Switch/Switch"

const ActiveCancel = () => {
    const { isLoading, updateAgentActive } = useActiveCancel()
    const { isAgentActive, setIsAgentActive } = useContext(AgentsContext)

    const { currentBusiness } = useContext(WrapperContext)

    const isDisabled = (): boolean => {
        if (isAgentActive === currentBusiness?.is_active) return true

        return false
    }

    return (
        <div className="flex flex-col w-full gap-4">
            <h2 className="flex gap-2 items-center text-slate-400">
                <InfoIcon width="17.5" height="17.5" className="fill-slate-400" />
                Activar / desactivar agentes
            </h2>
            <form
                onSubmit={updateAgentActive}
                className="flex justify-between w-full items-center gap-4"
            >
                <Switch
                    value={isAgentActive}
                    setValue={() => {
                        setIsAgentActive((prev) => !prev)
                    }}
                />
                <Button
                    className="w-[170px] h-[42px]"
                    isLoading={isLoading}
                    size="sm"
                    btnType="submit"
                    type="primary"
                    disabled={isDisabled()}
                >
                    Actualizar
                </Button>
            </form>
        </div>
    )
}

export default ActiveCancel
