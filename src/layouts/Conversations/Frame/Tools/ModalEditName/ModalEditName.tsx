import PopUp from "@/components/PopUp/PopUp"
import styles from "./ModalEditName.module.css"
import { useContext, useEffect } from "react"
import { ConversationsContext } from "../../../Conversations.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import InputText from "@/components/InputText/Input"
import { useModalEditName } from "./useModalEditName"
import Button from "@/components/Button/Button"

const ModalEditName = () => {
    const { isOpenModalEditName, setIsOpenModalEditName, currentConversation } =
        useContext(ConversationsContext)

    const { onSubmit, newName, setNewName, isLoading, onError, setIsLoading, setOnError } =
        useModalEditName()

    const getFullNumber = (): string => {
        if (currentConversation === null) return "N/A"
        return `+${currentConversation.phone_country_code} ${formatPhoneNumber(currentConversation.phone_number)}`
    }

    const hydrateIfExistingRealName = (): void => {
        if (!isOpenModalEditName) return
        if (currentConversation === null) return
        if (currentConversation.name === null) return
        setNewName(currentConversation.name)
    }

    const clear = (): void => {
        setNewName("")
        setIsLoading(false)
        setOnError(null)
    }

    // eslint-disable-next-line
    useEffect(hydrateIfExistingRealName, [currentConversation, isOpenModalEditName])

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
