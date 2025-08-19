import UtensilsIcon from "@/components/Icons/utensils"
import styles from "./Menu.module.css"
import Button from "@/components/Button/Button"
import { useContext } from "react"
import { MenuContext } from "./Menu.context"
import Items from "./Items/Items"
import Modifiers from "./Modifiers/Modifiers"

const Menu = () => {
    const { currentView, setCurrentView } = useContext(MenuContext)

    return (
        <div className={styles.menu}>
            <h1 className="text-[1.8rem] mb-4 text-slate-200 flex gap-2 items-center w-full">
                <span className="flex items-center">
                    <UtensilsIcon width="25" height="25" className="fill-slate-200" />
                </span>
                Menú
            </h1>
            <div className={styles.wrapper}>
                <div className={styles.wrapper_selection}>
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
                            setCurrentView("modifiers")
                        }}
                        type="outline"
                        size="sm"
                        className={`${styles.rounded_btn} ${currentView === "modifiers" && styles.selected}`}
                    >
                        Opciones
                    </Button>
                </div>
                <div className={styles.wrapper_content}>
                    {currentView === "items" && <Items />}
                    {currentView === "modifiers" && <Modifiers />}
                </div>
            </div>
        </div>
    )
}

export default Menu
