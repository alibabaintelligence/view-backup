import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    getBusinessCategoryItemInfoEndpoint,
    updateCategoryItemEndpoint,
} from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../Menu.context"
import { MessagesContext } from "@/context/Messages.context"
import { convertStringPriceToNumber } from "@/utils/prices"

interface IUseItemViewRes {
    getBusinessCategoryItemInfo: () => void
    isLoading: boolean
    itemName: string
    setItemName: Dispatch<SetStateAction<string>>
    itemAgentId: string
    setItemAgentId: Dispatch<SetStateAction<string>>
    itemPrice: string
    setItemPrice: Dispatch<SetStateAction<string>>
    itemDescription: string
    setItemDescription: Dispatch<SetStateAction<string>>
    hydrate: () => void
    isUpdateBtnDisabled: () => boolean
    updateCategoryItem: (e: FormEvent<HTMLFormElement>) => void
    isLoadingUpdateCategoryItem: boolean
    setIsLoadingUpdateCategoryItem: Dispatch<SetStateAction<boolean>>
    itemMultiItem: boolean
    setItemMultiItem: Dispatch<SetStateAction<boolean>>
    itemActive: boolean
    setItemActive: Dispatch<SetStateAction<boolean>>
}

interface IUseItemView {
    (): IUseItemViewRes
}

export const useItemView: IUseItemView = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const {
        selectedCategory,
        selectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
        setSelectedSubItem,
        setSelectedSubItemFamily,
    } = useContext(MenuContext)

    const [isLoading, setIsLoading] = useState<boolean>(true)

    const [itemName, setItemName] = useState<string>("")
    const [itemAgentId, setItemAgentId] = useState<string>("")
    const [itemPrice, setItemPrice] = useState<string>("")
    const [itemMultiItem, setItemMultiItem] = useState<boolean>(false)
    const [itemActive, setItemActive] = useState<boolean>(false)
    const [itemDescription, setItemDescription] = useState<string>("")

    const isUpdateBtnDisabled = (): boolean => {
        if (selectedCategoryItemDataInfo === null) return true
        if (
            itemName.trim() === "" ||
            itemPrice.trim() === "" ||
            itemDescription.trim() === "" ||
            itemAgentId.trim() === ""
        )
            return true
        if (
            itemName === selectedCategoryItemDataInfo.name &&
            itemAgentId === selectedCategoryItemDataInfo.agent_id &&
            itemPrice === selectedCategoryItemDataInfo.price.toString() &&
            itemDescription === selectedCategoryItemDataInfo.description &&
            itemMultiItem === selectedCategoryItemDataInfo.is_multi_item &&
            itemActive === selectedCategoryItemDataInfo.is_active
        )
            return true
        return false
    }

    const hydrate = (): void => {
        if (selectedCategoryItemDataInfo === null) {
            setItemName("")
            setItemAgentId("")
            setItemPrice("")
            setItemDescription("")
            setItemMultiItem(false)
            setItemActive(false)
            return
        }

        setItemName(selectedCategoryItemDataInfo.name)
        setItemAgentId(selectedCategoryItemDataInfo.agent_id)
        setItemPrice(selectedCategoryItemDataInfo.price.toString())
        setItemMultiItem(selectedCategoryItemDataInfo.is_multi_item)
        setItemActive(selectedCategoryItemDataInfo.is_active)
        setItemDescription(selectedCategoryItemDataInfo.description)
    }

    const [isLoadingUpdateCategoryItem, setIsLoadingUpdateCategoryItem] = useState<boolean>(false)

    const updateCategoryItem = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (currentBusiness === null) return
        if (selectedCategoryItemDataInfo === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingUpdateCategoryItem(true)
            const [data, error] = await updateCategoryItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    catitemuid: selectedCategoryItemDataInfo.uid,
                    item_name: itemName,
                    item_price: convertStringPriceToNumber(itemPrice),
                    item_description: itemDescription,
                    item_multi_item: itemMultiItem,
                    item_agent_id: itemAgentId,
                    item_active: itemActive,
                },
            })
            setIsLoadingUpdateCategoryItem(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            addMenuChange()
            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    name: data.item.name,
                    price: data.item.price,
                    description: itemDescription,
                    is_multi_item: itemMultiItem,
                    agent_id: itemAgentId,
                    is_active: itemActive,
                }
            })
        }
        void doFetch()
    }

    const getBusinessCategoryItemInfo = (): void => {
        if (currentBusiness === null) return
        if (selectedCategory === null) return
        if (selectedCategoryItem === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            setSelectedSubItem(null)
            setSelectedSubItemFamily(null)
            const [data, error] = await getBusinessCategoryItemInfoEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    catuid: selectedCategory.uid,
                    itemuid: selectedCategoryItem.uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setSelectedCategoryItemDataInfo(data.item)
        }
        void doFetch()
    }

    return {
        getBusinessCategoryItemInfo,
        isLoading,
        itemName,
        setItemName,
        itemPrice,
        setItemPrice,
        itemDescription,
        setItemDescription,
        hydrate,
        isUpdateBtnDisabled,
        updateCategoryItem,
        isLoadingUpdateCategoryItem,
        setIsLoadingUpdateCategoryItem,
        itemMultiItem,
        setItemMultiItem,
        itemAgentId,
        setItemAgentId,
        itemActive,
        setItemActive,
    }
}
