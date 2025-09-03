import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./NewCategory.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useNewCategoryModal } from "./useNewCategoryModal"
import Button from "@/components/Button/Button"

const NewCategoryModal = () => {
    const { isNewCategoryModalOpen, setIsNewCategoryModalOpen } = useContext(MenuContext)

    const {
        isLoadingAddNewCategory,
        onError,
        setNewName,
        newName,
        addNewCategory,
        setIsLoadingAddNewCategory,
        setOnError,
        newAgentId,
        setNewAgentId,
    } = useNewCategoryModal()

    const isDisabled = (): boolean => {
        return newName.trim() === "" || newAgentId.trim() === ""
    }

    const clear = (): void => {
        setNewName("")
        setNewAgentId("")
        setIsLoadingAddNewCategory(false)
        setOnError(null)
    }

    return (
        <PopUp clear={clear} isOpen={isNewCategoryModalOpen} setIsOpen={setIsNewCategoryModalOpen}>
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Nueva categoría</div>
                <form onSubmit={addNewCategory} className="flex flex-col gap-4">
                    <InputText
                        required
                        type="text"
                        value={newName}
                        setValue={setNewName}
                        id="new-name-category"
                        label="Nombre"
                        name="category-name"
                        maxLength={254}
                        className={styles.input_wrapper}
                    />
                    <InputText
                        required
                        type="text"
                        value={newAgentId}
                        setValue={setNewAgentId}
                        id="new-agent-id-category"
                        label="Identificador"
                        name="category-agent-id"
                        maxLength={254}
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
                        isLoading={isLoadingAddNewCategory}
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

export default NewCategoryModal
