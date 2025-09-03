import styles from "./MaxCancel.module.css"
import InfoIcon from "@/components/Icons/circle-info"
import InputText from "@/components/InputText/Input"
import { useContext } from "react"
import { AgentsContext } from "../Agents.context"
import Button from "@/components/Button/Button"
import { useMaxCancel } from "./useMaxCancel"
import { integerValidChars } from "@/utils/prices"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

const MaxCancel = () => {
    const { isLoading, updateMaxCancel } = useMaxCancel()
    const { maxCancel, setMaxCancel } = useContext(AgentsContext)
    const { currentBusiness } = useContext(WrapperContext)

    const isDisabled = (): boolean => {
        if (maxCancel.trim() === "") return true

        if (maxCancel === currentBusiness?.max_whatsapp_cancel_time.toString()) return true

        return false
    }

    return (
        <div className="flex flex-col w-full gap-4">
            <h2 className="flex gap-2 items-center text-slate-400">
                <InfoIcon width="17.5" height="17.5" className="fill-slate-400" />
                Máximo tiempo de cancelación
            </h2>
            <form
                onSubmit={updateMaxCancel}
                className="flex justify-between w-full items-center gap-4"
            >
                <InputText
                    required
                    type="text"
                    id="max-cancel-agent-whatsapp"
                    value={maxCancel}
                    setValue={(np: string) => {
                        for (let i = 0; i < np.length; i++) {
                            if (!integerValidChars.includes(np[i])) return
                        }
                        setMaxCancel(np)
                    }}
                    label="Máximo tiempo de cancelación (minutos)"
                    name="max-cancel-agent-whatsapp"
                    className={styles.input_wrapper}
                />
                <Button
                    className="w-[170px] h-[42px]"
                    isLoading={isLoading}
                    btnType="submit"
                    size="sm"
                    type="primary"
                    disabled={isDisabled()}
                >
                    Actualizar
                </Button>
            </form>
        </div>
    )
}

export default MaxCancel
