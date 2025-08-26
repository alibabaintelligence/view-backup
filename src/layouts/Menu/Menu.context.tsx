import { createContext, Dispatch, RefObject, SetStateAction, useRef, useState } from "react"
import Menu from "./Menu"
import { TMenuViews } from "./Menu.types"
import { ICategory } from "@/shared/interfaces/menu/menu.interfaces"
import { createPortal } from "react-dom"
import NewCategoryModal from "./Modals/NewCategory/NewCategory"
import NewCategoryItemModal from "./Modals/NewCategoryItem/NewCategoryItem"

export const MenuContext = createContext<IMenuContext>({} as IMenuContext)

interface IMenuContext {
    currentView: TMenuViews
    setCurrentView: Dispatch<SetStateAction<TMenuViews>>
    businessMenu: ICategory[]
    setBusinessMenu: Dispatch<SetStateAction<ICategory[]>>
    isLoadingBusinessMenu: boolean
    setIsLoadingBusinessMenu: Dispatch<SetStateAction<boolean>>
    isNewCategoryModalOpen: boolean
    setIsNewCategoryModalOpen: Dispatch<SetStateAction<boolean>>
    isNewCategoryItemModalOpen: boolean
    setIsNewCategoryItemModalOpen: Dispatch<SetStateAction<boolean>>
    refNewCategoryItemTocategoryUid: RefObject<string | null>
    selectedCategory: ICategory | null
    setSelectedCategory: Dispatch<SetStateAction<ICategory | null>>
    selectedCategoryDataInfo: ICategory | null
    setSelectedCategoryDataInfo: Dispatch<SetStateAction<ICategory | null>>
}

const MenuContextWrapper = () => {
    const [currentView, setCurrentView] = useState<TMenuViews>("items")
    const [businessMenu, setBusinessMenu] = useState<ICategory[]>([])
    const [isLoadingBusinessMenu, setIsLoadingBusinessMenu] = useState<boolean>(true)
    const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(null)
    const [selectedCategoryDataInfo, setSelectedCategoryDataInfo] = useState<ICategory | null>(null)

    const [isNewCategoryModalOpen, setIsNewCategoryModalOpen] = useState<boolean>(false)
    const [isNewCategoryItemModalOpen, setIsNewCategoryItemModalOpen] = useState<boolean>(false)
    const refNewCategoryItemTocategoryUid = useRef<string | null>(null)

    return (
        <MenuContext.Provider
            value={{
                currentView,
                setCurrentView,
                businessMenu,
                setBusinessMenu,
                isLoadingBusinessMenu,
                setIsLoadingBusinessMenu,
                isNewCategoryModalOpen,
                setIsNewCategoryModalOpen,
                isNewCategoryItemModalOpen,
                setIsNewCategoryItemModalOpen,
                refNewCategoryItemTocategoryUid,
                selectedCategory,
                setSelectedCategory,
                selectedCategoryDataInfo,
                setSelectedCategoryDataInfo,
            }}
        >
            {createPortal(<NewCategoryModal />, document.body)}
            {createPortal(<NewCategoryItemModal />, document.body)}
            <Menu />
        </MenuContext.Provider>
    )
}

export default MenuContextWrapper
