import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./NewFamily.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useNewFamilyModal } from "./useNewFamilyModal"
import Button from "@/components/Button/Button"
import { integerValidChars } from "@/utils/prices"

const NewFamilyModal = () => {
    const { isNewFamilyModalOpen, setIsNewFamilyModalOpen } = useContext(MenuContext)

    const {
        isLoadingAddNewFamily,
        onError,
        setNewName,
        newName,
        addNewFamily,
        setIsLoadingAddNewFamily,
        setOnError,
        newMin,
        setNewMin,
        newMax,
        setNewMax,
    } = useNewFamilyModal()

    const isDisabled = (): boolean => {
        return newName.trim() === "" || newMin.trim() === "" || newMax.trim() === ""
    }

    const clear = (): void => {
        setNewName("")
        setNewMin("")
        setNewMax("")
        setIsLoadingAddNewFamily(false)
        setOnError(null)
    }

    return (
        <PopUp clear={clear} isOpen={isNewFamilyModalOpen} setIsOpen={setIsNewFamilyModalOpen}>
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Nueva familia de sub-items</div>
                <form onSubmit={addNewFamily} className="flex flex-col gap-4">
                    <InputText
                        required
                        type="text"
                        value={newName}
                        setValue={setNewName}
                        id="new-name-family"
                        label="Nombre"
                        name="family-name"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
                    <div className="flex justify-between gap-3 items-center">
                        <InputText
                            required
                            type="text"
                            value={newMin}
                            setValue={(np: string) => {
                                for (let i = 0; i < np.length; i++) {
                                    if (!integerValidChars.includes(np[i])) return
                                }
                                setNewMin(np)
                            }}
                            id="new-min-family"
                            label="Mínimo"
                            name="category-modifier-min"
                            className={styles.input_wrapper}
                        />
                        <InputText
                            required
                            type="text"
                            value={newMax}
                            setValue={(np: string) => {
                                for (let i = 0; i < np.length; i++) {
                                    if (!integerValidChars.includes(np[i])) return
                                }
                                setNewMax(np)
                            }}
                            id="new-max-family"
                            label="Máximo"
                            name="category-modifier-max"
                            className={styles.input_wrapper}
                        />
                    </div>
                    {onError !== null && (
                        <div className={styles.error}>
                            <CircleExclamationIcon width="15" height="15" type="error" />
                            <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                        </div>
                    )}
                    <Button
                        className="ml-auto mt-4 w-[170px]"
                        isLoading={isLoadingAddNewFamily}
                        btnType="submit"
                        type="primary"
                        disabled={isDisabled()}
                    >
                        Crear
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default NewFamilyModal
