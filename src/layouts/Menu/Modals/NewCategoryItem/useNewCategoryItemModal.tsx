import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { addNewCategoryItemEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { convertStringPriceToNumber } from "@/utils/prices"
import { ICategory } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseNewCategoryItemModalRes {
    itemName: string
    setItemName: Dispatch<SetStateAction<string>>
    itemPrice: string
    setItemPrice: Dispatch<SetStateAction<string>>
    itemDescription: string
    setItemDescription: Dispatch<SetStateAction<string>>
    itemAgentId: string
    setItemAgentId: Dispatch<SetStateAction<string>>
    isLoadingAddNewCategoryItem: boolean
    setIsLoadingAddNewCategoryItem: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    addNewCategoryItem: (e: FormEvent<HTMLFormElement>) => void
}

interface IUseNewCategoryItemModal {
    (): IUseNewCategoryItemModalRes
}

export const useNewCategoryItemModal: IUseNewCategoryItemModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setBusinessMenu,
        setIsNewCategoryItemModalOpen,
        refNewCategoryItemTocategoryUid,
        selectedCategoryDataInfo,
        setSelectedCategoryDataInfo,
    } = useContext(MenuContext)

    const [itemName, setItemName] = useState<string>("")
    const [itemPrice, setItemPrice] = useState<string>("")
    const [itemDescription, setItemDescription] = useState<string>("")
    const [itemAgentId, setItemAgentId] = useState<string>("")

    const [isLoadingAddNewCategoryItem, setIsLoadingAddNewCategoryItem] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const addNewCategoryItem = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        const catuid = refNewCategoryItemTocategoryUid.current

        if (currentBusiness === null) return
        if (catuid === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewCategoryItem(true)
            const [data, error] = await addNewCategoryItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    catuid: catuid,
                    item_name: itemName,
                    item_price: convertStringPriceToNumber(itemPrice),
                    item_description: itemDescription,
                    item_agent_id: itemAgentId,
                },
            })
            setIsLoadingAddNewCategoryItem(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            setBusinessMenu((prev) => {
                const np: ICategory[] = []

                for (let i = 0; i < prev.length; i++) {
                    if (prev[i].uid !== catuid) {
                        np.push(prev[i])
                        continue
                    }

                    np.push({
                        ...prev[i],
                        items: [data.item, ...prev[i].items],
                    })
                }

                return np
            })
            setIsNewCategoryItemModalOpen(false)

            if (selectedCategoryDataInfo !== null) {
                setSelectedCategoryDataInfo((prev) => {
                    if (prev === null) return null

                    return {
                        ...prev,
                        items: [data.item, ...prev.items],
                    }
                })
            }
        }
        void doFetch()
    }

    return {
        itemName,
        setItemName,
        itemPrice,
        setItemPrice,
        itemDescription,
        setItemDescription,
        isLoadingAddNewCategoryItem,
        setIsLoadingAddNewCategoryItem,
        onError,
        setOnError,
        addNewCategoryItem,
        itemAgentId,
        setItemAgentId,
    }
}
