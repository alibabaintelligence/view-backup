import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import {
    getBusinessCategoryModifierInfoEndpoint,
    updateCategoryModifierEndpoint,
} from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../Menu.context"
import { MessagesContext } from "@/context/Messages.context"

interface IUseModifierViewRes {
    getBusinessCategoryModifierInfo: () => void
    isLoading: boolean
    updateModName: string
    setUpdateModName: Dispatch<SetStateAction<string>>
    updateModAgentId: string
    setUpdateModAgentId: Dispatch<SetStateAction<string>>
    updateModMin: string
    setUpdateModMin: Dispatch<SetStateAction<string>>
    updateModMax: string
    setUpdateModMax: Dispatch<SetStateAction<string>>
    updateModRequired: boolean
    setUpdateModRequired: Dispatch<SetStateAction<boolean>>
    isUpdateBtnDisabled: () => boolean
    updateCategoryModifierInfo: (e: FormEvent<HTMLFormElement>) => void
    isLoadingUpdateCategoryModifierInfo: boolean
}

interface IUseModifierView {
    (): IUseModifierViewRes
}

export const useModifierView: IUseModifierView = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)
    const {
        selectedCategory,
        selectedCategoryModifier,
        setSelectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,
        selectedCategoryModifierDataInfo,
    } = useContext(MenuContext)

    const [isLoading, setIsLoading] = useState<boolean>(true)

    const [updateModName, setUpdateModName] = useState<string>("")
    const [updateModAgentId, setUpdateModAgentId] = useState<string>("")
    const [updateModMin, setUpdateModMin] = useState<string>("")
    const [updateModMax, setUpdateModMax] = useState<string>("")
    const [updateModRequired, setUpdateModRequired] = useState<boolean>(false)

    const getBusinessCategoryModifierInfo = (): void => {
        if (currentBusiness === null) return
        if (selectedCategory === null) return
        if (selectedCategoryModifier === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [data, error] = await getBusinessCategoryModifierInfoEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    moduid: selectedCategoryModifier.uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            setSelectedCategoryModifierDataInfo(data.modifier)

            setUpdateModName(data.modifier.name)
            setUpdateModAgentId(data.modifier.agent_id)
            setUpdateModMin(data.modifier.min_select.toString())
            setUpdateModMax(data.modifier.max_select.toString())
            setUpdateModRequired(data.modifier.required)
        }
        void doFetch()
    }

    const isUpdateBtnDisabled = (): boolean => {
        if (
            updateModName.trim() === "" ||
            updateModMin.trim() === "" ||
            updateModMax.trim() === "" ||
            updateModAgentId.trim() === ""
        )
            return true

        if (
            updateModName === selectedCategoryModifierDataInfo?.name &&
            updateModAgentId === selectedCategoryModifierDataInfo?.agent_id &&
            updateModMin === selectedCategoryModifierDataInfo?.min_select.toString() &&
            updateModMax === selectedCategoryModifierDataInfo?.max_select.toString() &&
            updateModRequired === selectedCategoryModifierDataInfo?.required
        )
            return true

        return false
    }

    const [isLoadingUpdateCategoryModifierInfo, setIsLoadingUpdateCategoryModifierInfo] =
        useState<boolean>(false)

    const updateCategoryModifierInfo = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        if (isUpdateBtnDisabled()) return
        if (currentBusiness === null) return
        if (selectedCategory === null) return
        if (selectedCategoryModifier === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingUpdateCategoryModifierInfo(true)
            const [data, error] = await updateCategoryModifierEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                    moduid: selectedCategoryModifier.uid,
                },
                body: {
                    name: updateModName,
                    required: updateModRequired,
                    min_select: parseInt(updateModMin),
                    max_select: parseInt(updateModMax),
                    agent_id: updateModAgentId,
                },
            })
            setIsLoadingUpdateCategoryModifierInfo(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            if (data === null) return
            addMenuChange()
            setSelectedCategoryModifier(data.modifier)
            setSelectedCategoryModifierDataInfo((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    name: data.modifier.name,
                    agent_id: data.modifier.agent_id,
                    min_select: data.modifier.min_select,
                    max_select: data.modifier.max_select,
                    required: data.modifier.required,
                }
            })
        }
        void doFetch()
    }

    return {
        getBusinessCategoryModifierInfo,
        isLoading,
        updateModName,
        setUpdateModName,
        updateModMin,
        setUpdateModMin,
        updateModMax,
        setUpdateModMax,
        updateModRequired,
        setUpdateModRequired,
        isUpdateBtnDisabled,
        updateCategoryModifierInfo,
        isLoadingUpdateCategoryModifierInfo,
        updateModAgentId,
        setUpdateModAgentId,
    }
}
