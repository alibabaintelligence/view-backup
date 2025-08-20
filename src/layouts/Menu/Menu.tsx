import UtensilsIcon from "@/components/Icons/utensils"
import PlusIcon from "@/components/Icons/plus"
import styles from "./Menu.module.css"
import Button from "@/components/Button/Button"
import { useContext } from "react"
import { MenuContext } from "./Menu.context"
import Items from "./Items/Items"
import Modifiers from "./Modifiers/Modifiers"

const Menu = () => {
    const { currentView, setCurrentView, setIsNewCategoryModalOpen, setIsLoadingBusinessMenu } =
        useContext(MenuContext)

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
                                setCurrentView("modifiers")

                                // put loader true of other
                                setIsLoadingBusinessMenu(true)
                            }}
                            type="outline"
                            size="sm"
                            className={`${styles.rounded_btn} ${currentView === "modifiers" && styles.selected}`}
                        >
                            Opciones
                        </Button>
                    </div>
                    <div className={styles.wrapper_selection_right}>
                        <Button
                            onClick={() => {
                                if (currentView === "items") {
                                    setIsNewCategoryModalOpen(true)
                                    return
                                }
                            }}
                            type="outline"
                            size="sm"
                            className={styles.btn_icon}
                        >
                            <PlusIcon width="12.5px" height="12.5px" className="fill-slate-200" />
                            Crear {currentView === "items" ? "Categoría" : "Modificador"}
                        </Button>
                    </div>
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
