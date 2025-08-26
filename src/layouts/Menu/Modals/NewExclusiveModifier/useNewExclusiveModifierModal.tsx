import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addNewExclusiveModifierEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { ICategoryModifierComplete } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseNewExclusiveModifierModalRes {
    modifierName: string
    setModifierName: Dispatch<SetStateAction<string>>
    modifierRequired: boolean
    setModifierRequired: Dispatch<SetStateAction<boolean>>
    modifierMin: string
    setModifierMin: Dispatch<SetStateAction<string>>
    modifierMax: string
    setModifierMax: Dispatch<SetStateAction<string>>
    isLoadingAddNewExclusiveModifier: boolean
    setIsLoadingAddNewExclusiveModifier: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    addNewExclusiveModifier: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseNewExclusiveModifierModal {
    (): IUseNewExclusiveModifierModalRes
}

export const useNewExclusiveModifierModal: IUseNewExclusiveModifierModal = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const {
        setIsNewExclusiveModifierModalOpen,
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
    } = useContext(MenuContext)

    const [modifierName, setModifierName] = useState<string>("")
    const [modifierRequired, setModifierRequired] = useState<boolean>(false)
    const [modifierMin, setModifierMin] = useState<string>("")
    const [modifierMax, setModifierMax] = useState<string>("")

    const [isLoadingAddNewExclusiveModifier, setIsLoadingAddNewExclusiveModifier] =
        useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addNewExclusiveModifier = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()
        if (selectedCategoryItemDataInfo === null) return
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewExclusiveModifier(true)
            const [data, error] = await addNewExclusiveModifierEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    itemuid: selectedCategoryItemDataInfo.uid,
                    name: modifierName,
                    required: modifierRequired,
                    min_select: parseInt(modifierMin),
                    max_select: parseInt(modifierMax),
                },
            })
            setIsLoadingAddNewExclusiveModifier(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            setIsNewExclusiveModifierModalOpen(false)

            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                let np: ICategoryModifierComplete[] = []

                if (prev.modifiers !== null) {
                    np = prev.modifiers
                }

                return {
                    ...prev,
                    modifiers: [data.modifier, ...np],
                }
            })
        }
        void doFetch()
    }

    return {
        modifierName,
        setModifierName,
        modifierRequired,
        setModifierRequired,
        modifierMin,
        setModifierMin,
        modifierMax,
        setModifierMax,
        isLoadingAddNewExclusiveModifier,
        setIsLoadingAddNewExclusiveModifier,
        onError,
        setOnError,
        addNewExclusiveModifier,
    }
}
