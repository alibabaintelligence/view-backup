import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    addNewExclusiveModifierEndpoint,
    getBusinessCategoryItemInfoEndpoint,
} from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import {
    ICategoryItemFamilyComplete,
    ICategoryModifierComplete,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"

interface IUseNewExclusiveModifierModalRes {
    modifierName: string
    setModifierName: Dispatch<SetStateAction<string>>
    modifierAgentId: string
    setModifierAgentId: Dispatch<SetStateAction<string>>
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
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setIsNewExclusiveModifierModalOpen,
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,

        selectedSubItem,
        selectedSubItemFamily,
        selectedCategory,
        selectedCategoryItem,
        setSelectedSubItem,
    } = useContext(MenuContext)

    const [modifierName, setModifierName] = useState<string>("")
    const [modifierAgentId, setModifierAgentId] = useState<string>("")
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
        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewExclusiveModifier(true)
            const [data, error] = await addNewExclusiveModifierEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    itemuid: selectedCategoryItemDataInfo.uid,
                    name: modifierName,
                    agent_id: modifierAgentId,
                    required: modifierRequired,
                    min_select: parseInt(modifierMin),
                    max_select: parseInt(modifierMax),

                    subitemuid: selectedSubItem ? selectedSubItem.uid : null,
                },
            })
            if (error !== null) {
                setIsLoadingAddNewExclusiveModifier(false)
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            if (selectedSubItem !== null && selectedSubItemFamily !== null) {
                const [data, errorInfo] = await getBusinessCategoryItemInfoEndpoint({
                    urlArgs: {
                        buid: currentBusiness.uid,
                        catuid: selectedCategory.uid,
                        itemuid: selectedCategoryItem.uid,
                    },
                })
                setIsLoadingAddNewExclusiveModifier(false)
                if (errorInfo !== null) {
                    setOnError(errorInfo.message)
                    return
                }
                if (data === null) return
                setSelectedCategoryItemDataInfo(data.item)

                const currFam: ICategoryItemFamilyComplete[] = data.item.multi_families
                    ? data.item.multi_families
                    : []
                for (let i = 0; i < currFam.length; i++) {
                    const f = currFam[i]

                    const currIt: ICategorySubItemComplete[] = f.items ? f.items : []
                    let letsBreak: boolean = false
                    for (let j = 0; j < currIt.length; j++) {
                        if (currIt[j].uid === selectedSubItem.uid) {
                            setSelectedSubItem(currIt[j])
                            letsBreak = true
                            break
                        }
                    }

                    if (letsBreak) break
                }
            } else {
                setIsLoadingAddNewExclusiveModifier(false)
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

            setIsNewExclusiveModifierModalOpen(false)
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
        modifierAgentId,
        setModifierAgentId,
    }
}
