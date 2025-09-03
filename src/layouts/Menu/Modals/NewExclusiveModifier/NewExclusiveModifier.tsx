import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./NewExclusiveModifier.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useNewExclusiveModifierModal } from "./useNewExclusiveModifierModal"
import Button from "@/components/Button/Button"
import { integerValidChars } from "@/utils/prices"
import Switch from "@/components/Switch/Switch"

const NewExclusiveModifierModal = () => {
    const {
        selectedCategoryItemDataInfo,
        isNewExclusiveModifierModalOpen,
        setIsNewExclusiveModifierModalOpen,

        selectedSubItem,
    } = useContext(MenuContext)

    const {
        modifierName,
        setModifierName,
        modifierRequired,
        setModifierRequired,
        modifierMin,
        setModifierMin,
        modifierMax,
        setModifierMax,
        isLoadingAddNewExclusiveModifier,
        setIsLoadingAddNewExclusiveModifier,
        onError,
        setOnError,
        addNewExclusiveModifier,
        modifierAgentId,
        setModifierAgentId,
    } = useNewExclusiveModifierModal()

    const isDisabled = (): boolean => {
        return (
            modifierName.trim() === "" ||
            modifierMin.trim() === "" ||
            modifierMax.trim() === "" ||
            modifierAgentId.trim() === ""
        )
    }

    const clear = (): void => {
        setModifierName("")
        setModifierAgentId("")
        setModifierRequired(false)
        setModifierMin("")
        setModifierMax("")
        setIsLoadingAddNewExclusiveModifier(false)
        setOnError(null)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isNewExclusiveModifierModalOpen}
            setIsOpen={setIsNewExclusiveModifierModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px] flex flex-col gap-1">
                    Nuevo modificador
                    <span className="text-[.8rem] text-slate-200">
                        (exclusivo para{" "}
                        <span className="text-red-400">
                            {selectedCategoryItemDataInfo?.name}
                            {selectedSubItem !== null ? ` - ${selectedSubItem.name}` : ""}
                        </span>
                        )
                    </span>
                </div>
                <form onSubmit={addNewExclusiveModifier} className="flex flex-col gap-4">
                    <InputText
                        required
                        type="text"
                        value={modifierName}
                        setValue={setModifierName}
                        id="new-name-category-modifier"
                        label="Nombre"
                        name="category-modifier-name"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
                    <InputText
                        required
                        type="text"
                        value={modifierAgentId}
                        setValue={setModifierAgentId}
                        id="new-agent-id-category-modifier"
                        label="Identificador"
                        name="category-modifier-agent-id"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
                    <div className="flex justify-between gap-3 items-center">
                        <InputText
                            required
                            type="text"
                            value={modifierMin}
                            setValue={(np: string) => {
                                for (let i = 0; i < np.length; i++) {
                                    if (!integerValidChars.includes(np[i])) return
                                }
                                setModifierMin(np)
                            }}
                            id="new-min-category-modifier"
                            label="Mínimo"
                            name="category-modifier-min"
                            className={styles.input_wrapper}
                        />
                        <InputText
                            required
                            type="text"
                            value={modifierMax}
                            setValue={(np: string) => {
                                for (let i = 0; i < np.length; i++) {
                                    if (!integerValidChars.includes(np[i])) return
                                }
                                setModifierMax(np)
                            }}
                            id="new-max-category-modifier"
                            label="Máximo"
                            name="category-modifier-max"
                            className={styles.input_wrapper}
                        />
                    </div>
                    <div className="flex gap-3 items-center justify-end">
                        <div className="flex justify-center items-center text-slate-200 text-[.9rem]">
                            ¿Requerido?
                        </div>
                        <Switch
                            value={modifierRequired}
                            setValue={() => {
                                setModifierRequired((prev) => !prev)
                            }}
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
                        isLoading={isLoadingAddNewExclusiveModifier}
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

export default NewExclusiveModifierModal
