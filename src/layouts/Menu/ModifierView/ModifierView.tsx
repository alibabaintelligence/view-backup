import ChevronleftIcon from "@/components/Icons/chevron-left"
import { useContext, useEffect, useRef } from "react"
import styles from "./ModifierView.module.css"
import { MenuContext } from "../Menu.context"
import ModifierViewSkeleton from "./ModifierView.skeleton"
import { useModifierView } from "./useModifierView"
import CompleteModifierItems from "./CompleteModifierItems/CompleteModifierItems"
import InputText from "@/components/InputText/Input"
import { integerValidChars } from "@/utils/prices"
import Switch from "@/components/Switch/Switch"
import Button from "@/components/Button/Button"

const ModifierView = () => {
    const {
        setSelectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,
        selectedCategoryModifierDataInfo,
    } = useContext(MenuContext)

    const {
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
    } = useModifierView()

    const controller_getBusinessCategoryModifierInfo = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getBusinessCategoryModifierInfo.current) return
        controller_getBusinessCategoryModifierInfo.current = true

        getBusinessCategoryModifierInfo()

        // eslint-disable-next-line
    }, [])

    const clearAndReturn = () => {
        setSelectedCategoryModifier(null)
        setSelectedCategoryModifierDataInfo(null)
    }

    return (
        <div className={styles.wrapper}>
            <div className="w-full flex justify-start items-center pb-6">
                <button
                    onClick={clearAndReturn}
                    className="w-fit flex gap-2 items-center rounded-md px-2 hover:bg-base-200-active transition-colors"
                >
                    <div>
                        <ChevronleftIcon width="12.5" height="12.5" className="fill-slate-200" />
                    </div>
                    <div className="text-slate-200 text-[.8rem]">regresar</div>
                </button>
            </div>
            {!isLoading && (
                <form
                    onSubmit={updateCategoryModifierInfo}
                    className="w-full gap-4 flex flex-col mb-[60px] pr-[20px]"
                >
                    <div className="text-[1.1rem] flex gap-2 items-center text-slate-200">
                        Información
                    </div>
                    <div className="flex gap-4 w-full">
                        <div className="flex gap-2 items-center w-full">
                            <InputText
                                required
                                type="text"
                                value={updateModName}
                                setValue={setUpdateModName}
                                id="update-name-category-modifier"
                                label="Nombre"
                                name="category-modifier-name"
                                maxLength={254}
                                className={`${styles.input_wrapper}`}
                            />
                            <InputText
                                required
                                type="text"
                                value={updateModAgentId}
                                setValue={setUpdateModAgentId}
                                id="update-agent-id-category-modifier"
                                label="Identificador"
                                name="category-modifier-agent-id"
                                maxLength={254}
                                className={`${styles.input_wrapper}`}
                            />
                        </div>
                        <div className="flex justify-between gap-3 items-center">
                            <InputText
                                required
                                type="text"
                                value={updateModMin}
                                setValue={(np: string) => {
                                    for (let i = 0; i < np.length; i++) {
                                        if (!integerValidChars.includes(np[i])) return
                                    }
                                    setUpdateModMin(np)
                                }}
                                id="update-min-category-modifier"
                                label="Mínimo"
                                name="category-modifier-min"
                                className={styles.input_wrapper}
                            />
                            <InputText
                                required
                                type="text"
                                value={updateModMax}
                                setValue={(np: string) => {
                                    for (let i = 0; i < np.length; i++) {
                                        if (!integerValidChars.includes(np[i])) return
                                    }
                                    setUpdateModMax(np)
                                }}
                                id="update-max-category-modifier"
                                label="Máximo"
                                name="category-modifier-max"
                                className={styles.input_wrapper}
                            />
                        </div>
                        <div className="flex gap-3 items-center justify-end">
                            <div className="flex justify-center items-center text-slate-200 text-[.9rem]">
                                ¿Requerido?
                            </div>
                            <Switch
                                value={updateModRequired}
                                setValue={() => {
                                    setUpdateModRequired((prev) => !prev)
                                }}
                            />
                        </div>
                    </div>
                    <div className="flex w-full justify-end h-[35px]">
                        <Button
                            isLoading={isLoadingUpdateCategoryModifierInfo}
                            type="primary"
                            disabled={isUpdateBtnDisabled()}
                            btnType="submit"
                            size="sm"
                        >
                            Actualizar
                        </Button>
                    </div>
                </form>
            )}
            <div className={styles.wrapper_container}>
                {isLoading && <ModifierViewSkeleton />}
                {!isLoading && selectedCategoryModifierDataInfo !== null && (
                    <>
                        <CompleteModifierItems value={selectedCategoryModifierDataInfo} />
                    </>
                )}
            </div>
        </div>
    )
}

export default ModifierView
