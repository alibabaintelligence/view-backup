import styles from "./CategoryView.module.css"
import ChevronleftIcon from "@/components/Icons/chevron-left"
import { useContext, useEffect, useRef } from "react"
import { MenuContext } from "../Menu.context"
import { useCategoryView } from "./useCategoryView"
import CategoryViewSkeleton from "./CategoryView.skeleton"
import Categories from "../Items/Categories/Categories"
import Modifiers from "./Modifiers/Modifiers"
import { ICategory, ICategoryItemReduced } from "@/shared/interfaces/menu/menu.interfaces"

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

    const callbackUpdateActive = (uid: string, status: boolean) => {
        setSelectedCategoryDataInfo((prev) => {
            if (prev === null) return null

            let items: ICategoryItemReduced[] = []
            for (let i = 0; i < prev.items.length; i++) {
                if (prev.items[i].uid !== uid) {
                    items.push(prev.items[i])
                    continue
                }

                items.push({
                    ...prev.items[i],
                    is_active: status,
                })
            }

            return {
                ...prev,
                items,
            }
        })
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
                        <Categories
                            callbackUpdateActive={callbackUpdateActive}
                            isInfoView
                            value={selectedCategoryDataInfo}
                        />
                    </>
                )}
            </div>
        </div>
    )
}

export default CategoryView
