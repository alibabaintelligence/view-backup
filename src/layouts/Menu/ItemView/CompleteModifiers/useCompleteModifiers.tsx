import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { toggleExclusiveModifierEndpoint } from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { ICategoryModifierComplete } from "@/shared/interfaces/menu/menu.interfaces"
import { MessagesContext } from "@/context/Messages.context"

interface IUseCompleteModifiersRes {
    isLoadingToggle: string | null
    toggleExclusiveModifier: (m: ICategoryModifierComplete) => void
}

interface IUseCompleteModifiers {
    (): IUseCompleteModifiersRes
}

export const useCompleteModifiers: IUseCompleteModifiers = () => {
    const { currentBusiness } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const { setSelectedCategoryItemDataInfo, selectedCategoryItemDataInfo } =
        useContext(MenuContext)

    const [isLoadingToggle, setIsLoadingToogle] = useState<string | null>(null)

    const toggleExclusiveModifier = (m: ICategoryModifierComplete): void => {
        if (currentBusiness === null) return
        if (selectedCategoryItemDataInfo === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingToogle(m.uid)
            const [data, error] = await toggleExclusiveModifierEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    moduid: m.uid,
                    itemuid: selectedCategoryItemDataInfo.uid,
                    relation: m.relation_exception === "exclude" ? "include" : "exclude",
                },
            })
            setIsLoadingToogle(null)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return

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
        isLoadingToggle,
        toggleExclusiveModifier,
    }
}
