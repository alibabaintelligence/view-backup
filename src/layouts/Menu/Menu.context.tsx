import { createContext, Dispatch, SetStateAction, useState } from "react"
import Menu from "./Menu"
import { TMenuViews } from "./Menu.types"
import { ICategory } from "@/shared/interfaces/menu/menu.interfaces"

export const MenuContext = createContext<IMenuContext>({} as IMenuContext)

interface IMenuContext {
    currentView: TMenuViews
    setCurrentView: Dispatch<SetStateAction<TMenuViews>>
    businessMenu: ICategory[]
    setBusinessMenu: Dispatch<SetStateAction<ICategory[]>>
    isLoadingBusinessMenu: boolean
    setIsLoadingBusinessMenu: Dispatch<SetStateAction<boolean>>
}

const MenuContextWrapper = () => {
    const [currentView, setCurrentView] = useState<TMenuViews>("items")
    const [businessMenu, setBusinessMenu] = useState<ICategory[]>([])
    const [isLoadingBusinessMenu, setIsLoadingBusinessMenu] = useState<boolean>(true)

    return (
        <MenuContext.Provider
            value={{
                currentView,
                setCurrentView,
                businessMenu,
                setBusinessMenu,
                isLoadingBusinessMenu,
                setIsLoadingBusinessMenu,
            }}
        >
            <Menu />
        </MenuContext.Provider>
    )
}

export default MenuContextWrapper
