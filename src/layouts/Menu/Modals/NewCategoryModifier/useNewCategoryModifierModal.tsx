import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addNewCategoryModifierEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"

interface IUseNewCategoryModifierModalRes {
    modifierName: string
    setModifierName: Dispatch<SetStateAction<string>>
    modifierRequired: boolean
    setModifierRequired: Dispatch<SetStateAction<boolean>>
    modifierMin: string
    setModifierMin: Dispatch<SetStateAction<string>>
    modifierAgentId: string
    setModifierAgentId: Dispatch<SetStateAction<string>>
    modifierMax: string
    setModifierMax: Dispatch<SetStateAction<string>>
    isLoadingAddNewCategoryModifier: boolean
    setIsLoadingAddNewCategoryModifier: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    addNewCategoryModifier: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseNewCategoryModifierModal {
    (): IUseNewCategoryModifierModalRes
}

export const useNewCategoryModifierModal: IUseNewCategoryModifierModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setIsNewCategoryModifierModalOpen,
        setSelectedCategoryDataInfo,
        selectedCategoryDataInfo,
    } = useContext(MenuContext)

    const [modifierName, setModifierName] = useState<string>("")
    const [modifierRequired, setModifierRequired] = useState<boolean>(false)
    const [modifierMin, setModifierMin] = useState<string>("")
    const [modifierMax, setModifierMax] = useState<string>("")
    const [modifierAgentId, setModifierAgentId] = useState<string>("")

    const [isLoadingAddNewCategoryModifier, setIsLoadingAddNewCategoryModifier] =
        useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addNewCategoryModifier = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()
        if (selectedCategoryDataInfo === null) return

        const catuid = selectedCategoryDataInfo.uid

        if (currentBusiness === null) return
        if (catuid === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewCategoryModifier(true)
            const [data, error] = await addNewCategoryModifierEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    catuid: catuid,
                    name: modifierName,
                    required: modifierRequired,
                    min_select: parseInt(modifierMin),
                    max_select: parseInt(modifierMax),
                    agent_id: modifierAgentId,
                },
            })
            setIsLoadingAddNewCategoryModifier(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            setIsNewCategoryModifierModalOpen(false)

            setSelectedCategoryDataInfo((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    modifiers: [data.modifier, ...prev.modifiers],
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
        isLoadingAddNewCategoryModifier,
        setIsLoadingAddNewCategoryModifier,
        onError,
        setOnError,
        addNewCategoryModifier,
        modifierAgentId,
        setModifierAgentId,
    }
}
