import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./EditExclusiveModifierItem.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext, useEffect } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useEditExclusiveModifierItemModal } from "./useEditExclusiveModifierItem"
import Button from "@/components/Button/Button"
import { validateInputPrice } from "@/utils/prices"

const EditExclusiveModifierItemModal = () => {
    const {
        isEditExclusiveModifierItemModalOpen,
        setisEditExclusiveModifierItemModalOpen,
        refNewCategoryItemTocategoryUid,
        refEditCategoryModifierItem,
        selectedCategoryItemDataInfo,

        selectedSubItem,
    } = useContext(MenuContext)

    const {
        modifierItemName,
        setModifierItemName,
        modifierItemPrice,
        setModifierItemPrice,
        isLoadingEditCategoryModifierItem,
        setIsLoadingEditCategoryModifierItem,
        onError,
        setOnError,
        updateExclusiveModifierItem,
        hydrate,
    } = useEditExclusiveModifierItemModal()

    useEffect(() => {
        if (!isEditExclusiveModifierItemModalOpen) return

        hydrate()

        // eslint-disable-next-line
    }, [isEditExclusiveModifierItemModalOpen])

    const isDisabled = (): boolean => {
        if (modifierItemName.trim() === "" || modifierItemPrice.trim() === "") return true
        if (
            modifierItemName === refEditCategoryModifierItem.current?.name &&
            modifierItemPrice === refEditCategoryModifierItem.current?.price.toString()
        )
            return true
        return false
    }

    const clear = (): void => {
        refNewCategoryItemTocategoryUid.current = null
        refEditCategoryModifierItem.current = null
        setModifierItemName("")
        setModifierItemPrice("")
        setIsLoadingEditCategoryModifierItem(false)
        setOnError(null)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isEditExclusiveModifierItemModalOpen}
            setIsOpen={setisEditExclusiveModifierItemModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px] flex flex-col gap-1">
                    Editar opción
                    <span className="text-[.8rem] text-slate-200">
                        (exclusivo para{" "}
                        <span className="text-red-400">
                            {selectedCategoryItemDataInfo?.name}
                            {selectedSubItem !== null ? ` - ${selectedSubItem.name}` : ""}
                        </span>
                        )
                    </span>
                </div>
                <form onSubmit={updateExclusiveModifierItem} className="flex flex-col gap-4">
                    <div className={`w-full flex flex-col gap-4 ${styles.not_allowed}`}>
                        <InputText
                            required
                            type="text"
                            value={modifierItemName}
                            setValue={setModifierItemName}
                            id="edit-name-category-modifier-item"
                            label="Nombre"
                            name="category-modifier-item-name"
                            maxLength={254}
                            className={styles.input_wrapper}
                        />
                        <div className="text-slate-400 text-[.8rem] mt-[-10px] mb-[10px]">
                            * No se puede editar el nombre
                        </div>
                    </div>
                    <InputText
                        required
                        type="text"
                        value={modifierItemPrice}
                        setValue={(np: string) => {
                            const parsed = validateInputPrice(np)
                            setModifierItemPrice(parsed)
                        }}
                        id="edit-price-category-modifier-item"
                        label="Precio"
                        name="category-item-modifier-price"
                        className={styles.input_wrapper}
                    />
                    {onError !== null && (
                        <div className={styles.error}>
                            <CircleExclamationIcon width="15" height="15" type="error" />
                            <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                        </div>
                    )}
                    <Button
                        className="ml-auto mt-4 w-[170px]"
                        isLoading={isLoadingEditCategoryModifierItem}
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

export default EditExclusiveModifierItemModal
