import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addEditExclusiveModifierEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { ICategoryModifierComplete } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseEditExclusiveModifierModalRes {
    modifierName: string
    setModifierName: Dispatch<SetStateAction<string>>
    modifierRequired: boolean
    setModifierRequired: Dispatch<SetStateAction<boolean>>
    modifierMin: string
    setModifierMin: Dispatch<SetStateAction<string>>
    modifierMax: string
    setModifierMax: Dispatch<SetStateAction<string>>
    isLoadingAddEditExclusiveModifier: boolean
    setIsLoadingAddEditExclusiveModifier: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    addEditExclusiveModifier: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseEditExclusiveModifierModal {
    (): IUseEditExclusiveModifierModalRes
}

export const useEditExclusiveModifierModal: IUseEditExclusiveModifierModal = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const {
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
        setIsEditExclusiveModifierModalOpen,
        refEditExclusiveModifier,
    } = useContext(MenuContext)

    const [modifierName, setModifierName] = useState<string>("")
    const [modifierRequired, setModifierRequired] = useState<boolean>(false)
    const [modifierMin, setModifierMin] = useState<string>("")
    const [modifierMax, setModifierMax] = useState<string>("")

    const [isLoadingAddEditExclusiveModifier, setIsLoadingAddEditExclusiveModifier] =
        useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addEditExclusiveModifier = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()
        const ref = refEditExclusiveModifier.current
        if (ref === null) return
        if (currentBusiness === null) return
        if (selectedCategoryItemDataInfo === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddEditExclusiveModifier(true)
            const [data, error] = await addEditExclusiveModifierEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    moduid: ref.uid,
                    itemuid: selectedCategoryItemDataInfo.uid,
                    required: modifierRequired,
                    min_select: parseInt(modifierMin),
                    max_select: parseInt(modifierMax),
                },
            })
            setIsLoadingAddEditExclusiveModifier(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            setIsEditExclusiveModifierModalOpen(false)

            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                let np: ICategoryModifierComplete[] = []
                const newM: ICategoryModifierComplete[] = []

                if (prev.modifiers !== null) {
                    np = prev.modifiers
                }

                for (let i = 0; i < np.length; i++) {
                    if (np[i].uid !== data.modifier.uid) {
                        newM.push(np[i])
                        continue
                    }

                    newM.push({
                        ...data.modifier,
                        items: np[i].items,
                    })
                }

                return {
                    ...prev,
                    modifiers: newM,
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
        isLoadingAddEditExclusiveModifier,
        setIsLoadingAddEditExclusiveModifier,
        onError,
        setOnError,
        addEditExclusiveModifier,
    }
}
