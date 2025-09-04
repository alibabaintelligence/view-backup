import UtensilsIcon from "@/components/Icons/utensils"
import ChevronleftIcon from "@/components/Icons/chevron-left"
import InfoIcon from "@/components/Icons/circle-info"
import PenIcon from "@/components/Icons/pen"
import PlusIcon from "@/components/Icons/plus"
import TrashIcon from "@/components/Icons/xmark"
import styles from "./Menu.module.css"
import Button from "@/components/Button/Button"
import { useContext } from "react"
import { MenuContext } from "./Menu.context"
import Items from "./Items/Items"
import Wansoft from "./Wansoft/Wansoft"
import CategoryView from "./CategoryView/CategoryView"
import ItemView from "./ItemView/ItemView"
import ModifierView from "./ModifierView/ModifierView"
import { WrapperContext } from "../Wrapper/Wrapper.context"
import { getCompleteDate } from "@/shared/utils/dates"

const Menu = () => {
    const {
        currentView,
        setCurrentView,
        setIsNewCategoryModalOpen,
        setIsLoadingBusinessMenu,
        selectedCategory,
        setIsEditCategoryModalOpen,
        selectedCategoryItem,
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        selectedCategoryModifier,
        setSelectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,
        openModalDeleteAny,
        setIsDoForcedMenuUpdateModalOpen,
    } = useContext(MenuContext)
    const { currentBusinessMenuPendingUpdates, currentBusinessMenuUat } = useContext(WrapperContext)

    const getTextOfDelete = (): string => {
        if (selectedCategory === null) return ""
        if (selectedCategoryModifier === null && selectedCategoryItem === null)
            return selectedCategory.name
        if (selectedCategoryModifier !== null) return selectedCategoryModifier.name
        if (selectedCategoryItem !== null) return selectedCategoryItem.name
        return ""
    }

    const clickOnDelete = (): void => {
        if (selectedCategory === null) return
        if (selectedCategoryModifier === null && selectedCategoryItem === null)
            return openModalDeleteAny({
                kind: "category",
                name: selectedCategory.name,
                uid: selectedCategory.uid,
            })
        if (selectedCategoryModifier !== null)
            return openModalDeleteAny({
                kind: "modifier",
                name: selectedCategoryModifier.name,
                uid: selectedCategoryModifier.uid,
            })
        if (selectedCategoryItem !== null)
            return openModalDeleteAny({
                kind: "category_item",
                name: selectedCategoryItem.name,
                uid: selectedCategoryItem.uid,
            })
    }

    return (
        <div className={styles.menu}>
            <h1 className="text-[1.8rem] mb-4 text-slate-200 flex gap-2 items-center w-full">
                <span className="flex items-center">
                    <UtensilsIcon width="25" height="25" className="fill-slate-200" />
                </span>
                Menú
                {selectedCategory !== null && (
                    <>
                        <span className="flex items-center">
                            <ChevronleftIcon
                                width="17.5"
                                height="17.5"
                                className="fill-slate-300 rotate-180"
                            />
                        </span>
                        <span
                            onClick={() => {
                                setSelectedCategoryItem(null)
                                setSelectedCategoryItemDataInfo(null)
                                setSelectedCategoryModifier(null)
                                setSelectedCategoryModifierDataInfo(null)
                            }}
                            className={`!text-[1.3rem] text-slate-300 ${
                                (selectedCategoryItem !== null ||
                                    selectedCategoryModifier !== null) &&
                                "cursor-pointer hover:underline"
                            }`}
                        >
                            {selectedCategory.name}
                        </span>
                        {selectedCategoryItem === null && selectedCategoryModifier === null && (
                            <button
                                onClick={() => {
                                    setIsEditCategoryModalOpen(true)
                                }}
                                className="hover:bg-base-200-active bg-base-200 items-center justify-center p-[6px] flex rounded"
                            >
                                <PenIcon
                                    width="12.5px"
                                    height="12.5px"
                                    className="fill-indigo-300"
                                />
                            </button>
                        )}
                    </>
                )}
                {selectedCategoryModifier !== null && (
                    <>
                        <span className="flex items-center">
                            <ChevronleftIcon
                                width="17.5"
                                height="17.5"
                                className="fill-slate-300 rotate-180"
                            />
                        </span>
                        <span className="!text-[1.3rem] text-slate-300">
                            {selectedCategoryModifier.name}
                        </span>
                    </>
                )}
                {selectedCategoryItem !== null && (
                    <>
                        <span className="flex items-center">
                            <ChevronleftIcon
                                width="17.5"
                                height="17.5"
                                className="fill-slate-300 rotate-180"
                            />
                        </span>
                        <span className="!text-[1.3rem] text-slate-300">
                            {selectedCategoryItem.name}
                        </span>
                    </>
                )}
                <div className="ml-auto flex gap-4 items-center pr-[20px]">
                    {currentBusinessMenuUat !== null && (
                        <div className="text-slate-400 text-[.8rem] flex items-center">
                            * Última actualización: {getCompleteDate(currentBusinessMenuUat)}
                        </div>
                    )}
                    {currentBusinessMenuPendingUpdates !== 0 && (
                        <button
                            onClick={() => {
                                setIsDoForcedMenuUpdateModalOpen(true)
                            }}
                            className="text-[.9rem] bg-base-600 py-[5px] px-[12.5px] rounded-md flex gap-2 items-center"
                        >
                            <InfoIcon width="12.5" height="12.5" className="fill-slate-300" />
                            {currentBusinessMenuPendingUpdates} actualizaci
                            {currentBusinessMenuPendingUpdates !== 1 ? "o" : "ó"}n
                            {currentBusinessMenuPendingUpdates !== 1 ? "es" : ""}
                        </button>
                    )}
                    {(selectedCategory !== null ||
                        selectedCategoryModifier !== null ||
                        selectedCategoryItem !== null) && (
                        <div>
                            <Button
                                onClick={clickOnDelete}
                                type="primary"
                                size="sm"
                                className={styles.btn_icon}
                            >
                                <TrashIcon className="fill-white w-[15px] h-[15px]" />
                                Eliminar {getTextOfDelete()}
                            </Button>
                        </div>
                    )}
                </div>
            </h1>
            {selectedCategory !== null &&
                selectedCategoryModifier !== null &&
                selectedCategoryItem === null && <ModifierView />}
            {selectedCategory !== null &&
                selectedCategoryItem !== null &&
                selectedCategoryModifier === null && <ItemView />}
            {selectedCategory !== null &&
                selectedCategoryItem === null &&
                selectedCategoryModifier === null && <CategoryView />}
            {selectedCategory === null && (
                <div className={styles.wrapper}>
                    <div className={styles.wrapper_selection}>
                        <div className={styles.wrapper_selection_left}>
                            <Button
                                onClick={() => {
                                    setCurrentView("items")
                                }}
                                type="outline"
                                size="sm"
                                className={`${styles.rounded_btn} ${currentView === "items" && styles.selected}`}
                            >
                                Platillos
                            </Button>
                            <Button
                                onClick={() => {
                                    setCurrentView("wansoft")

                                    // put loader true of other
                                    setIsLoadingBusinessMenu(true)
                                }}
                                type="outline"
                                size="sm"
                                className={`${styles.rounded_btn} ${currentView === "wansoft" && styles.selected}`}
                            >
                                Wansoft
                            </Button>
                        </div>
                        <div className={styles.wrapper_selection_right}>
                            {currentView === "items" && (
                                <Button
                                    onClick={() => {
                                        setIsNewCategoryModalOpen(true)
                                    }}
                                    type="outline"
                                    size="sm"
                                    className={styles.btn_icon}
                                >
                                    <PlusIcon
                                        width="12.5px"
                                        height="12.5px"
                                        className="fill-slate-200"
                                    />
                                    Crear Categoría
                                </Button>
                            )}
                        </div>
                    </div>
                    <div className={styles.wrapper_content}>
                        {currentView === "items" && <Items />}
                        {currentView === "wansoft" && <Wansoft />}
                    </div>
                </div>
            )}
        </div>
    )
}

export default Menu
