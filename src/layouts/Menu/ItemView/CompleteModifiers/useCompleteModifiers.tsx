import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    getBusinessCategoryItemInfoEndpoint,
    toggleExclusiveModifierEndpoint,
    toggleExclusiveModifierItemEndpoint,
} from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import {
    ICategoryItemFamilyComplete,
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
    ICategorySubItemComplete,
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
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const {
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
        selectedSubItem,
        selectedSubItemFamily,
        selectedCategoryItem,
        selectedCategory,
        setSelectedSubItem,
    } = useContext(MenuContext)

    const [isLoadingToggle, setIsLoadingToogle] = useState<string | null>(null)

    const toggleExclusiveModifier = (m: ICategoryModifierComplete): void => {
        if (currentBusiness === null) return
        if (selectedCategoryItemDataInfo === null) return
        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return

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

                    subitemuid: selectedSubItem ? selectedSubItem.uid : null,
                },
            })
            if (error !== null) {
                setIsLoadingToogle(null)
                addToastrMsg(error.message, "error")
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
                setIsLoadingToogle(null)
                if (errorInfo !== null) {
                    addToastrMsg(errorInfo.message, "error")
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
                setIsLoadingToogle(null)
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
        if (selectedCategoryItem === null) return
        if (selectedCategory === null) return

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

                    subitemuid: selectedSubItem ? selectedSubItem.uid : null,
                },
            })
            if (error !== null) {
                setIsLoadingToogleItem(null)
                addToastrMsg(error.message, "error")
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
                setIsLoadingToogleItem(null)
                if (errorInfo !== null) {
                    addToastrMsg(errorInfo.message, "error")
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
                setIsLoadingToogleItem(null)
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
