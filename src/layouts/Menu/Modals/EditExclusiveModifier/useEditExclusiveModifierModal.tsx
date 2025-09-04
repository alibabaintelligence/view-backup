import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    addEditExclusiveModifierEndpoint,
    getBusinessCategoryItemInfoEndpoint,
} from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import {
    ICategoryItemFamilyComplete,
    ICategoryModifierComplete,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"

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
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
        setIsEditExclusiveModifierModalOpen,
        refEditExclusiveModifier,

        selectedSubItem,
        setSelectedSubItem,
        selectedSubItemFamily,
        selectedCategoryItem,
        selectedCategory,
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

        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return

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

                    subitemuid: selectedSubItem ? selectedSubItem.uid : null,
                },
            })
            if (error !== null) {
                setIsLoadingAddEditExclusiveModifier(false)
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
                setIsLoadingAddEditExclusiveModifier(false)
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
                setIsLoadingAddEditExclusiveModifier(false)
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
            setIsEditExclusiveModifierModalOpen(false)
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
