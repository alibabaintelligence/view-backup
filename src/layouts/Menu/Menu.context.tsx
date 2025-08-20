import { createContext, Dispatch, SetStateAction, useState } from "react"
import Menu from "./Menu"
import { TMenuViews } from "./Menu.types"
import { ICategory } from "@/shared/interfaces/menu/menu.interfaces"
import { createPortal } from "react-dom"
import NewCategoryModal from "./Modals/NewCategory/NewCategory"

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
}

const MenuContextWrapper = () => {
    const [currentView, setCurrentView] = useState<TMenuViews>("items")
    const [businessMenu, setBusinessMenu] = useState<ICategory[]>([])
    const [isLoadingBusinessMenu, setIsLoadingBusinessMenu] = useState<boolean>(true)

    const [isNewCategoryModalOpen, setIsNewCategoryModalOpen] = useState<boolean>(false)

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
            }}
        >
            {createPortal(<NewCategoryModal />, document.body)}
            <Menu />
        </MenuContext.Provider>
    )
}

export default MenuContextWrapper
