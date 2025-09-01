import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { Dispatch, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { IValue } from "@/components/DropdownSearch/DropdownSearch"
import { linkItemToFamilyEndpoint } from "@/services/routes/menu/menu.routes"
import {
    ICategoryItemFamilyComplete,
    ICategoryItemReduced,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"

interface IUseNewFamilyModalRes {
    isLoadingAddNewItem: boolean
    setIsLoadingAddNewItem: Dispatch<SetStateAction<boolean>>
    onError: string | null
    setOnError: Dispatch<SetStateAction<string | null>>
    linkItem: (myNewItems: IValue[]) => void
}

interface IUseNewFamilyModal {
    (): IUseNewFamilyModalRes
}

export const useNewFamilyModal: IUseNewFamilyModal = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const {
        selectedCategoryItemDataInfo,
        setSelectedCategoryItemDataInfo,
        refEditFamily,
        businessMenu,
        setIsLinkItemToFamilyModalOpen,
    } = useContext(MenuContext)

    const [isLoadingAddNewItem, setIsLoadingAddNewItem] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const getItemWithId = (id: string): ICategoryItemReduced | null => {
        for (let i = 0; i < businessMenu.length; i++) {
            const c = businessMenu[i]
            for (let j = 0; j < c.items.length; j++) {
                if (c.items[j].uid === id) return c.items[j]
            }
        }
        return null
    }

    const linkItem = (myNewItems: IValue[]): void => {
        const ourRef = refEditFamily.current
        if (selectedCategoryItemDataInfo === null) return
        if (ourRef === null) return
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingAddNewItem(true)
            const [_, error] = await linkItemToFamilyEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    famuid: ourRef.uid,
                    parentitemuid: selectedCategoryItemDataInfo.uid,
                    subitemuid: myNewItems.map((v) => v.key),
                },
            })
            setIsLoadingAddNewItem(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                const famNp: ICategoryItemFamilyComplete[] = prev.multi_families
                    ? prev.multi_families
                    : []
                const newNp: ICategoryItemFamilyComplete[] = []

                for (let i = 0; i < famNp.length; i++) {
                    const fam = famNp[i]

                    if (fam.uid !== ourRef.uid) {
                        newNp.push(fam)
                        continue
                    }

                    const currI: ICategorySubItemComplete[] = fam.items ? fam.items : []
                    const newI: ICategorySubItemComplete[] = []

                    for (let j = 0; j < myNewItems.length; j++) {
                        const iv: IValue = myNewItems[j]
                        const refiv = getItemWithId(iv.key)

                        if (refiv === null) continue

                        newI.push({
                            ...refiv,

                            // dont worry
                            conditions: [],
                            description: "",
                            is_multi_item: false,
                            modifiers: [],
                        })
                    }

                    newNp.push({
                        ...fam,
                        items: [...newI, ...currI],
                    })
                }

                return {
                    ...prev,
                    multi_families: newNp,
                }
            })
            setIsLinkItemToFamilyModalOpen(false)
        }
        void doFetch()
    }

    return {
        isLoadingAddNewItem,
        setIsLoadingAddNewItem,
        onError,
        setOnError,
        linkItem,
    }
}
