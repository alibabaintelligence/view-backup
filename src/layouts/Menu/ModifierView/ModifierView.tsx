import ChevronleftIcon from "@/components/Icons/chevron-left"
import { useContext, useEffect, useRef } from "react"
import styles from "./ModifierView.module.css"
import { MenuContext } from "../Menu.context"
import ModifierViewSkeleton from "./ModifierView.skeleton"
import { useModifierView } from "./useModifierView"
import CompleteModifierItems from "./CompleteModifierItems/CompleteModifierItems"

const ModifierView = () => {
    const {
        setSelectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,
        selectedCategoryModifierDataInfo,
    } = useContext(MenuContext)

    const { getBusinessCategoryModifierInfo, isLoading } = useModifierView()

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
