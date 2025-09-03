import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./NewCategoryItem.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useNewCategoryItemModal } from "./useNewCategoryItemModal"
import Button from "@/components/Button/Button"
import { validateInputPrice } from "@/utils/prices"

const NewCategoryItemModal = () => {
    const {
        isNewCategoryItemModalOpen,
        setIsNewCategoryItemModalOpen,
        refNewCategoryItemTocategoryUid,
    } = useContext(MenuContext)

    const {
        itemName,
        setItemName,
        itemPrice,
        setItemPrice,
        itemDescription,
        setItemDescription,
        isLoadingAddNewCategoryItem,
        setIsLoadingAddNewCategoryItem,
        onError,
        setOnError,
        addNewCategoryItem,
        itemAgentId,
        setItemAgentId,
    } = useNewCategoryItemModal()

    const isDisabled = (): boolean => {
        return (
            itemName.trim() === "" ||
            itemPrice.trim() === "" ||
            itemDescription.trim() === "" ||
            itemAgentId.trim() === ""
        )
    }

    const clear = (): void => {
        refNewCategoryItemTocategoryUid.current = null
        setItemName("")
        setItemPrice("")
        setItemAgentId("")
        setItemDescription("")
        setIsLoadingAddNewCategoryItem(false)
        setOnError(null)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isNewCategoryItemModalOpen}
            setIsOpen={setIsNewCategoryItemModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Nuevo platillo</div>
                <form onSubmit={addNewCategoryItem} className="flex flex-col gap-4">
                    <InputText
                        required
                        type="text"
                        value={itemName}
                        setValue={setItemName}
                        id="new-name-category-item"
                        label="Nombre"
                        name="category-item-name"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
                    <InputText
                        required
                        type="text"
                        value={itemAgentId}
                        setValue={setItemAgentId}
                        id="new-agent-id-category-item"
                        label="Identificador"
                        name="category-item-agent-id"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
                    <InputText
                        required
                        type="text"
                        value={itemPrice}
                        setValue={(np: string) => {
                            const parsed = validateInputPrice(np)
                            setItemPrice(parsed)
                        }}
                        id="new-price-category-item"
                        label="Precio"
                        name="category-item-price"
                        className={styles.input_wrapper}
                    />
                    <InputText
                        isTextArea
                        required
                        type="text"
                        value={itemDescription}
                        setValue={setItemDescription}
                        id="new-description-category-item"
                        label="Descripción"
                        name="category-item-description"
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
                        isLoading={isLoadingAddNewCategoryItem}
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

export default NewCategoryItemModal
