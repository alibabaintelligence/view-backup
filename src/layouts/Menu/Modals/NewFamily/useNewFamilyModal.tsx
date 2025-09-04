import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addNewFamilyEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { ICategoryItemFamilyComplete } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseNewFamilyModalRes {
    isLoadingAddNewFamily: boolean
    onError: string | null
    setNewName: Dispatch<SetStateAction<string>>
    newName: string
    addNewFamily: (e: FormEvent<HTMLFormElement>) => void
    setIsLoadingAddNewFamily: Dispatch<SetStateAction<boolean>>
    setOnError: Dispatch<SetStateAction<string | null>>
    newMin: string
    setNewMin: Dispatch<SetStateAction<string>>
    newMax: string
    setNewMax: Dispatch<SetStateAction<string>>
}

interface IUseNewFamilyModal {
    (): IUseNewFamilyModalRes
}

export const useNewFamilyModal: IUseNewFamilyModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setIsNewFamilyModalOpen,
        selectedCategoryItemDataInfo,
        setSelectedCategoryItemDataInfo,
    } = useContext(MenuContext)

    const [newName, setNewName] = useState<string>("")
    const [newMin, setNewMin] = useState<string>("")
    const [newMax, setNewMax] = useState<string>("")

    const [isLoadingAddNewFamily, setIsLoadingAddNewFamily] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addNewFamily = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (selectedCategoryItemDataInfo === null) return
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewFamily(true)
            const [data, error] = await addNewFamilyEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    catitemuid: selectedCategoryItemDataInfo.uid,
                    name: newName,
                    min_select: parseInt(newMin),
                    max_select: parseInt(newMax),
                },
            })
            setIsLoadingAddNewFamily(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                const prevF: ICategoryItemFamilyComplete[] = prev.multi_families
                    ? prev.multi_families
                    : []

                return {
                    ...prev,
                    multi_families: [data.family, ...prevF],
                }
            })

            setIsNewFamilyModalOpen(false)
        }
        void doFetch()
    }

    return {
        isLoadingAddNewFamily,
        onError,
        setNewName,
        newName,
        addNewFamily,
        setIsLoadingAddNewFamily,
        setOnError,
        newMin,
        setNewMin,
        newMax,
        setNewMax,
    }
}
