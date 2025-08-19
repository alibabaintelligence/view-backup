import { createContext, Dispatch, SetStateAction, useState } from "react"
import Menu from "./Menu"
import { TMenuViews } from "./Menu.types"

export const MenuContext = createContext<IMenuContext>({} as IMenuContext)

interface IMenuContext {
    currentView: TMenuViews
    setCurrentView: Dispatch<SetStateAction<TMenuViews>>
}

const MenuContextWrapper = () => {
    const [currentView, setCurrentView] = useState<TMenuViews>("items")

    return (
        <MenuContext.Provider
            value={{
                currentView,
                setCurrentView,
            }}
        >
            <Menu />
        </MenuContext.Provider>
    )
}

export default MenuContextWrapper
