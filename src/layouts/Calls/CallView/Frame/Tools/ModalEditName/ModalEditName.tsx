import PopUp from "@/components/PopUp/PopUp"
import styles from "./ModalEditName.module.css"
import { useContext, useEffect } from "react"
import { CallsContext } from "../../../../Calls.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import InputText from "@/components/InputText/Input"
import { useModalEditName } from "./useModalEditName"
import Button from "@/components/Button/Button"

const ModalEditName = () => {
    const { isOpenModalEditName, setIsOpenModalEditName, selectedCompleteCall } =
        useContext(CallsContext)

    const { onSubmit, newName, setNewName, isLoading, onError, setIsLoading, setOnError } =
        useModalEditName()

    const getFullNumber = (): string => {
        if (selectedCompleteCall === null) return "N/A"
        return `+${selectedCompleteCall.customer_phone_country_code || ""} ${formatPhoneNumber(selectedCompleteCall.customer_phone_number || "")}`
    }

    const hydrateIfExistingRealName = (): void => {
        if (!isOpenModalEditName) return
        if (selectedCompleteCall === null) return
        if (selectedCompleteCall.customer_name === null) return
        setNewName(selectedCompleteCall.customer_name)
    }

    const clear = (): void => {
        setNewName("")
        setIsLoading(false)
        setOnError(null)
    }

    // eslint-disable-next-line
    useEffect(hydrateIfExistingRealName, [selectedCompleteCall, isOpenModalEditName])

    return (
        <PopUp clear={clear} isOpen={isOpenModalEditName} setIsOpen={setIsOpenModalEditName}>
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem]">Cambiar de nombre al cliente:</div>
                <div className="bg-slate-700 w-fit mb-1 text-[.8rem] py-[3px] px-[10px] rounded-[3px]">
                    {getFullNumber()}
                </div>
                <form onSubmit={onSubmit}>
                    <InputText
                        required
                        type="text"
                        value={newName}
                        setValue={setNewName}
                        id="edit-name-client"
                        label="Nuevo nombre"
                        name="name"
                        maxLength={128}
                        onError={onError}
                        className={styles.input_wrapper}
                    />
                    <Button
                        className="ml-auto mt-4 w-[170px]"
                        isLoading={isLoading}
                        btnType="submit"
                        type="primary"
                        disabled={newName.trim() === ""}
                    >
                        Cambiar nombre
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default ModalEditName
