import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { editCategoryEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"

interface IUseEditCategoryModalRes {
    isLoadingEditCategory: boolean
    setIsLoadingEditCategory: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setNewName: Dispatch<SetStateAction<string>>
    newName: string
    editCategory: (e: FormEvent<HTMLFormElement>) => void
    setOnError: Dispatch<SetStateAction<string | null>>
}

interface IUseEditCategoryModal {
    (): IUseEditCategoryModalRes
}

export const useEditCategoryModal: IUseEditCategoryModal = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const {
        setIsEditCategoryModalOpen,
        setSelectedCategoryDataInfo,
        setSelectedCategory,
        selectedCategoryDataInfo,
    } = useContext(MenuContext)

    const [newName, setNewName] = useState<string>("")
    const [isLoadingEditCategory, setIsLoadingEditCategory] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const editCategory = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (selectedCategoryDataInfo === null) return
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingEditCategory(true)
            const [_, error] = await editCategoryEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    category_name: newName,
                    catuid: selectedCategoryDataInfo.uid,
                },
            })
            setIsLoadingEditCategory(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            setIsEditCategoryModalOpen(false)
            setSelectedCategoryDataInfo((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    name: newName,
                }
            })
            setSelectedCategory((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    name: newName,
                }
            })
        }
        void doFetch()
    }

    return {
        isLoadingEditCategory,
        setIsLoadingEditCategory,
        onError,
        setNewName,
        newName,
        editCategory,
        setOnError,
    }
}
