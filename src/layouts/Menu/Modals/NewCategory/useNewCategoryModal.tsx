import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addNewCategoryEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"

interface IUseNewCategoryModalRes {
    isLoadingAddNewCategory: boolean
    onError: string | null
    setNewName: Dispatch<SetStateAction<string>>
    newName: string
    setNewAgentId: Dispatch<SetStateAction<string>>
    newAgentId: string
    addNewCategory: (e: FormEvent<HTMLFormElement>) => void
    setIsLoadingAddNewCategory: Dispatch<SetStateAction<boolean>>
    setOnError: Dispatch<SetStateAction<string | null>>
}

interface IUseNewCategoryModal {
    (): IUseNewCategoryModalRes
}

export const useNewCategoryModal: IUseNewCategoryModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const { setBusinessMenu, setIsNewCategoryModalOpen } = useContext(MenuContext)

    const [newName, setNewName] = useState<string>("")
    const [newAgentId, setNewAgentId] = useState<string>("")
    const [isLoadingAddNewCategory, setIsLoadingAddNewCategory] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addNewCategory = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewCategory(true)
            const [data, error] = await addNewCategoryEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    category_name: newName,
                    category_agent_id: newAgentId,
                },
            })
            setIsLoadingAddNewCategory(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            setBusinessMenu((prev) => [data.category, ...prev])
            setIsNewCategoryModalOpen(false)
        }
        void doFetch()
    }

    return {
        isLoadingAddNewCategory,
        onError,
        setNewName,
        newName,
        addNewCategory,
        setIsLoadingAddNewCategory,
        setOnError,
        newAgentId,
        setNewAgentId,
    }
}
