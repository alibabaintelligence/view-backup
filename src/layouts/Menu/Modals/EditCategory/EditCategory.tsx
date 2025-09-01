import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import styles from "./EditCategory.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext, useEffect } from "react"
import InputText from "@/components/InputText/Input"
import { MenuContext } from "../../Menu.context"
import { useEditCategoryModal } from "./useEditCategoryModal"
import Button from "@/components/Button/Button"

const EditCategoryModal = () => {
    const { isEditCategoryModalOpen, setIsEditCategoryModalOpen, selectedCategoryDataInfo } =
        useContext(MenuContext)

    const {
        isLoadingEditCategory,
        setIsLoadingEditCategory,
        onError,
        setNewName,
        newName,
        editCategory,
        setOnError,
    } = useEditCategoryModal()

    const isDisabled = (): boolean => {
        return newName.trim() === "" || selectedCategoryDataInfo?.name === newName
    }

    const hydrate = (): void => {
        if (selectedCategoryDataInfo === null) return
        if (!isEditCategoryModalOpen) return
        setNewName(selectedCategoryDataInfo.name)
    }

    // eslint-disable-next-line
    useEffect(hydrate, [isEditCategoryModalOpen])

    const clear = (): void => {
        setNewName("")
        setIsLoadingEditCategory(false)
        setOnError(null)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isEditCategoryModalOpen}
            setIsOpen={setIsEditCategoryModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Editar categoría</div>
                <form onSubmit={editCategory} className="flex flex-col gap-4">
                    <InputText
                        required
                        type="text"
                        value={newName}
                        setValue={setNewName}
                        id="edit-name-category"
                        label="Nombre"
                        name="category-name"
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
                        isLoading={isLoadingEditCategory}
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

export default EditCategoryModal
