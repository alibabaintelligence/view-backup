import styles from "./CategoryView.module.css"
import ChevronleftIcon from "@/components/Icons/chevron-left"
import { useContext, useEffect, useRef } from "react"
import { MenuContext } from "../Menu.context"
import { useCategoryView } from "./useCategoryView"
import CategoryViewSkeleton from "./CategoryView.skeleton"
import Categories from "../Items/Categories/Categories"
import Modifiers from "./Modifiers/Modifiers"

const CategoryView = () => {
    const {
        setSelectedCategory,
        setSelectedCategoryDataInfo,
        setIsLoadingBusinessMenu,
        selectedCategoryDataInfo,
    } = useContext(MenuContext)

    const { getBusinessCategoryInfo, isLoading } = useCategoryView()

    const controller_getBusinessCategoryInfo = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getBusinessCategoryInfo.current) return
        controller_getBusinessCategoryInfo.current = true

        getBusinessCategoryInfo()

        // eslint-disable-next-line
    }, [])

    const clearAndReturn = () => {
        setSelectedCategory(null)
        setIsLoadingBusinessMenu(true)
        setSelectedCategoryDataInfo(null)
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
                {isLoading && <CategoryViewSkeleton />}
                {!isLoading && selectedCategoryDataInfo !== null && (
                    <>
                        <Modifiers value={selectedCategoryDataInfo} />
                        <Categories isInfoView value={selectedCategoryDataInfo} />
                    </>
                )}
            </div>
        </div>
    )
}

export default CategoryView
