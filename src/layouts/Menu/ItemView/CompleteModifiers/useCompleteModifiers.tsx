import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    toggleExclusiveModifierEndpoint,
    toggleExclusiveModifierItemEndpoint,
} from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import {
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"
import { MessagesContext } from "@/context/Messages.context"

interface IUseCompleteModifiersRes {
    isLoadingToggle: string | null
    toggleExclusiveModifier: (m: ICategoryModifierComplete) => void
    isLoadingToggleItem: string | null
    toggleExclusiveModifierItem: (
        m: ICategoryModifierComplete,
        mitem: ICategoryModifierItemComplete
    ) => void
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
                    const datamoduid = m.uid

                    if (np[i].uid !== datamoduid) {
                        newM.push(np[i])
                        continue
                    }

                    newM.push({
                        ...(data.modifier.uid
                            ? data.modifier
                            : {
                                  ...m,
                                  relation_exception: data.modifier.relation_exception,
                              }),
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

    const [isLoadingToggleItem, setIsLoadingToogleItem] = useState<string | null>(null)

    const toggleExclusiveModifierItem = (
        m: ICategoryModifierComplete,
        mitem: ICategoryModifierItemComplete
    ): void => {
        if (currentBusiness === null) return
        if (selectedCategoryItemDataInfo === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingToogleItem(mitem.uid)
            const newRelation = mitem.condition === "exclude" ? "include" : "exclude"
            const [data, error] = await toggleExclusiveModifierItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    moditemuid: mitem.uid,
                    itemuid: selectedCategoryItemDataInfo.uid,
                    relation: newRelation,
                },
            })
            setIsLoadingToogleItem(null)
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
                    if (np[i].uid !== m.uid) {
                        newM.push(np[i])
                        continue
                    }

                    const newItems: ICategoryModifierItemComplete[] = []

                    for (let j = 0; j < (np[i].items || []).length; j++) {
                        if ((np[i].items || [])[j].uid !== mitem.uid) {
                            newItems.push((np[i].items || [])[j])
                            continue
                        }
                        newItems.push({
                            ...(np[i].items || [])[j],
                            condition:
                                data.final_relation === "deleted" ? null : data.final_relation,
                        })
                    }

                    newM.push({
                        ...np[i],
                        items: newItems,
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
        isLoadingToggleItem,
        toggleExclusiveModifierItem,
    }
}
