import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addNewCategoryModifierItemEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { convertStringPriceToNumber } from "@/utils/prices"
import { ICategoryModifierItemComplete } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseNewModifierItemModalModalRes {
    modifierItemName: string
    setModifierItemName: Dispatch<SetStateAction<string>>
    modifierItemAgentId: string
    setModifierItemAgentId: Dispatch<SetStateAction<string>>
    modifierItemPrice: string
    setModifierItemPrice: Dispatch<SetStateAction<string>>
    isLoadingAddNewCategoryModifierItem: boolean
    setIsLoadingAddNewCategoryModifierItem: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    addNewCategoryModifierItem: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseNewModifierItemModalModal {
    (): IUseNewModifierItemModalModalRes
}

export const useNewModifierItemModalModal: IUseNewModifierItemModalModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setIsNewCategoryModifierItemModalOpen,
        selectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,
    } = useContext(MenuContext)

    const [modifierItemName, setModifierItemName] = useState<string>("")
    const [modifierItemAgentId, setModifierItemAgentId] = useState<string>("")
    const [modifierItemPrice, setModifierItemPrice] = useState<string>("")

    const [isLoadingAddNewCategoryModifierItem, setIsLoadingAddNewCategoryModifierItem] =
        useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addNewCategoryModifierItem = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return
        if (selectedCategoryModifier === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewCategoryModifierItem(true)
            const [data, error] = await addNewCategoryModifierItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    mod_item_name: modifierItemName,
                    mod_item_price: convertStringPriceToNumber(modifierItemPrice),
                    moduid: selectedCategoryModifier.uid,
                    mod_item_agent_id: modifierItemAgentId,
                },
            })
            setIsLoadingAddNewCategoryModifierItem(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            setSelectedCategoryModifierDataInfo((prev) => {
                if (prev === null) return null
                let pvItems: ICategoryModifierItemComplete[] = []

                if (prev.items !== null) {
                    pvItems = prev.items
                }

                return {
                    ...prev,
                    items: [data.item, ...pvItems],
                }
            })
            setIsNewCategoryModifierItemModalOpen(false)
        }
        void doFetch()
    }

    return {
        modifierItemName,
        setModifierItemName,
        modifierItemPrice,
        setModifierItemPrice,
        isLoadingAddNewCategoryModifierItem,
        setIsLoadingAddNewCategoryModifierItem,
        onError,
        setOnError,
        addNewCategoryModifierItem,
        modifierItemAgentId,
        setModifierItemAgentId,
    }
}
