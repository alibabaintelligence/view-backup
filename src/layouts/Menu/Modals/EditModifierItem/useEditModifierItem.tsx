import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { updateCategoryModifierItemEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { convertStringPriceToNumber } from "@/utils/prices"
import { ICategoryModifierItemComplete } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseEditModifierItemModalRes {
    modifierItemName: string
    setModifierItemName: Dispatch<SetStateAction<string>>
    modifierItemAgentId: string
    setModifierItemAgentId: Dispatch<SetStateAction<string>>
    modifierItemPrice: string
    setModifierItemPrice: Dispatch<SetStateAction<string>>
    isLoadingEditCategoryModifierItem: boolean
    setIsLoadingEditCategoryModifierItem: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    updateCategoryModifierItem: (e: FormEvent<HTMLFormElement>) => void
    hydrate: () => void
}

interface IUseEditModifierItemModal {
    (): IUseEditModifierItemModalRes
}

export const useEditModifierItemModal: IUseEditModifierItemModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setIsEditCategoryModifierItemModalOpen,
        selectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,

        refEditCategoryModifierItem,
    } = useContext(MenuContext)

    const [modifierItemName, setModifierItemName] = useState<string>("")
    const [modifierItemAgentId, setModifierItemAgentId] = useState<string>("")
    const [modifierItemPrice, setModifierItemPrice] = useState<string>("")

    const [isLoadingEditCategoryModifierItem, setIsLoadingEditCategoryModifierItem] =
        useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const hydrate = (): void => {
        const ourRef = refEditCategoryModifierItem.current

        if (ourRef === null) return
        setModifierItemName(ourRef.name)
        setModifierItemAgentId(ourRef.agent_id)
        setModifierItemPrice(ourRef.price.toString())
    }

    const updateCategoryModifierItem = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        const ourRef = refEditCategoryModifierItem.current
        if (currentBusiness === null) return
        if (selectedCategoryModifier === null) return
        if (ourRef === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingEditCategoryModifierItem(true)
            const [data, error] = await updateCategoryModifierItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    mod_item_name: modifierItemName,
                    mod_item_price: convertStringPriceToNumber(modifierItemPrice),
                    moditemuid: ourRef.uid,
                    mod_item_agent_id: modifierItemAgentId,
                },
            })
            setIsLoadingEditCategoryModifierItem(false)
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

                const nItems: ICategoryModifierItemComplete[] = []

                for (let i = 0; i < pvItems.length; i++) {
                    if (pvItems[i].uid !== data.item.uid) {
                        nItems.push(pvItems[i])
                        continue
                    }

                    nItems.push({
                        ...pvItems[i],
                        name: data.item.name,
                        agent_id: data.item.agent_id,
                        price: data.item.price,
                    })
                }

                return {
                    ...prev,
                    items: nItems,
                }
            })
            setIsEditCategoryModifierItemModalOpen(false)
        }
        void doFetch()
    }

    return {
        modifierItemName,
        setModifierItemName,
        modifierItemPrice,
        setModifierItemPrice,
        isLoadingEditCategoryModifierItem,
        setIsLoadingEditCategoryModifierItem,
        onError,
        setOnError,
        updateCategoryModifierItem,
        hydrate,
        modifierItemAgentId,
        setModifierItemAgentId,
    }
}
