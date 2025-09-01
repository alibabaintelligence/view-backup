import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./EditExclusiveModifier.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext, useEffect } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useEditExclusiveModifierModal } from "./useEditExclusiveModifierModal"
import Button from "@/components/Button/Button"
import { integerValidChars } from "@/utils/prices"
import Switch from "@/components/Switch/Switch"

const EditExclusiveModifierModal = () => {
    const {
        selectedCategoryItemDataInfo,
        isEditExclusiveModifierModalOpen,
        setIsEditExclusiveModifierModalOpen,
        refEditExclusiveModifier,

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
        isLoadingAddEditExclusiveModifier,
        setIsLoadingAddEditExclusiveModifier,
        onError,
        setOnError,
        addEditExclusiveModifier,
    } = useEditExclusiveModifierModal()

    const hydrate = (): void => {
        if (!isEditExclusiveModifierModalOpen) return
        if (refEditExclusiveModifier.current === null) return
        setModifierName(refEditExclusiveModifier.current.name)
        setModifierRequired(refEditExclusiveModifier.current.required)
        setModifierMin(refEditExclusiveModifier.current.min_select.toString())
        setModifierMax(refEditExclusiveModifier.current.max_select.toString())
    }

    // eslint-disable-next-line
    useEffect(hydrate, [isEditExclusiveModifierModalOpen])

    const isDisabled = (): boolean => {
        if (refEditExclusiveModifier.current === null) return true

        if (modifierName.trim() === "" || modifierMin.trim() === "" || modifierMax.trim() === "")
            return true

        if (
            modifierName === refEditExclusiveModifier.current.name &&
            modifierRequired === refEditExclusiveModifier.current.required &&
            modifierMin === refEditExclusiveModifier.current.min_select.toString() &&
            modifierMax === refEditExclusiveModifier.current.max_select.toString()
        )
            return true

        return false
    }

    const clear = (): void => {
        setModifierName("")
        setModifierRequired(false)
        setModifierMin("")
        setModifierMax("")
        setIsLoadingAddEditExclusiveModifier(false)
        setOnError(null)
        refEditExclusiveModifier.current = null
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isEditExclusiveModifierModalOpen}
            setIsOpen={setIsEditExclusiveModifierModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px] flex flex-col gap-1">
                    Editar modificador
                    <span className="text-[.8rem] text-slate-200">
                        (exclusivo para{" "}
                        <span className="text-red-400">
                            {selectedCategoryItemDataInfo?.name}
                            {selectedSubItem !== null ? ` - ${selectedSubItem.name}` : ""}
                        </span>
                        )
                    </span>
                </div>
                <form onSubmit={addEditExclusiveModifier} className="flex flex-col gap-4">
                    <div className={`w-full flex flex-col gap-4 ${styles.not_allowed}`}>
                        <InputText
                            required
                            type="text"
                            value={modifierName}
                            setValue={setModifierName}
                            id="edit-name-category-modifier"
                            label="Nombre"
                            name="category-modifier-name"
                            maxLength={254}
                            disabled
                            className={styles.input_wrapper}
                        />
                        <div className="text-slate-400 text-[.8rem] mt-[-10px] mb-[10px]">
                            * No se puede editar el nombre
                        </div>
                    </div>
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
                            id="edit-min-category-modifier"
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
                            id="edit-max-category-modifier"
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
                        isLoading={isLoadingAddEditExclusiveModifier}
                        btnType="submit"
                        type="primary"
                        disabled={isDisabled()}
                    >
                        Editar
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default EditExclusiveModifierModal
