import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./EditModifierItem.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext, useEffect } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useEditModifierItemModal } from "./useEditModifierItem"
import Button from "@/components/Button/Button"
import { validateInputPrice } from "@/utils/prices"

const EditModifierItemModal = () => {
    const {
        isEditCategoryModifierItemModalOpen,
        setIsEditCategoryModifierItemModalOpen,
        refNewCategoryItemTocategoryUid,
        refEditCategoryModifierItem,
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
        updateCategoryModifierItem,
        hydrate,
        modifierItemAgentId,
        setModifierItemAgentId,
    } = useEditModifierItemModal()

    useEffect(() => {
        if (!isEditCategoryModifierItemModalOpen) return

        hydrate()

        // eslint-disable-next-line
    }, [isEditCategoryModifierItemModalOpen])

    const isDisabled = (): boolean => {
        if (
            modifierItemName.trim() === "" ||
            modifierItemPrice.trim() === "" ||
            modifierItemAgentId.trim() === ""
        )
            return true
        if (
            modifierItemName === refEditCategoryModifierItem.current?.name &&
            modifierItemAgentId === refEditCategoryModifierItem.current?.agent_id &&
            modifierItemPrice === refEditCategoryModifierItem.current?.price.toString()
        )
            return true
        return false
    }

    const clear = (): void => {
        refNewCategoryItemTocategoryUid.current = null
        refEditCategoryModifierItem.current = null
        setModifierItemName("")
        setModifierItemAgentId("")
        setModifierItemPrice("")
        setIsLoadingEditCategoryModifierItem(false)
        setOnError(null)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isEditCategoryModifierItemModalOpen}
            setIsOpen={setIsEditCategoryModifierItemModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Editar opción</div>
                <form onSubmit={updateCategoryModifierItem} className="flex flex-col gap-4">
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
                    <InputText
                        required
                        type="text"
                        value={modifierItemAgentId}
                        setValue={setModifierItemAgentId}
                        id="edit-agent_id-category-modifier-item"
                        label="Identificador"
                        name="category-modifier-item-agent_id"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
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

export default EditModifierItemModal
