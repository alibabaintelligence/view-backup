import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./NewModifierItem.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useNewModifierItemModalModal } from "./useNewModifierItem"
import Button from "@/components/Button/Button"
import { validateInputPrice } from "@/utils/prices"

const NewModifierItemModal = () => {
    const {
        isNewCategoryModifierItemModalOpen,
        setIsNewCategoryModifierItemModalOpen,
        refNewCategoryItemTocategoryUid,
    } = useContext(MenuContext)

    const {
        modifierItemName,
        setModifierItemName,
        modifierItemPrice,
        setModifierItemPrice,
        isLoadingAddNewCategoryModifierItem,
        setIsLoadingAddNewCategoryModifierItem,
        onError,
        setOnError,
        addNewCategoryModifierItem,
        modifierItemAgentId,
        setModifierItemAgentId,
    } = useNewModifierItemModalModal()

    const isDisabled = (): boolean => {
        return (
            modifierItemName.trim() === "" ||
            modifierItemPrice.trim() === "" ||
            modifierItemAgentId.trim() === ""
        )
    }

    const clear = (): void => {
        refNewCategoryItemTocategoryUid.current = null
        setModifierItemName("")
        setModifierItemAgentId("")
        setModifierItemPrice("")
        setIsLoadingAddNewCategoryModifierItem(false)
        setOnError(null)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isNewCategoryModifierItemModalOpen}
            setIsOpen={setIsNewCategoryModifierItemModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Nueva opción</div>
                <form onSubmit={addNewCategoryModifierItem} className="flex flex-col gap-4">
                    <InputText
                        required
                        type="text"
                        value={modifierItemName}
                        setValue={setModifierItemName}
                        id="new-name-category-modifier-item"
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
                        id="new-agent-id-category-modifier-item"
                        label="Identificador"
                        name="category-modifier-item-agent-id"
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
                        id="new-price-category-modifier-item"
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
                        isLoading={isLoadingAddNewCategoryModifierItem}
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

export default NewModifierItemModal
