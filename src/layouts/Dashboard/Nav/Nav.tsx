import Button from "@/components/Button/Button"
import { useDashboard } from "../useDashboard"
import styles from "./Nav.module.css"
import { useContext } from "react"
import IconUser from "@/components/Icons/user"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

const Nav = () => {
    const { logout, isLoading } = useDashboard()

    const { client } = useContext(WrapperContext)

    const getClientName = (): string => {
        if (client === null) return "N/A"
        return client.name
    }

    return (
        <nav className={styles.nav}>
            <div className="flex items-center gap-2">
                <div className="p-[11px] bg-base-200 rounded-full">
                    <IconUser width="12.5" height="12.5" className="fill-white" />
                </div>
                <div className="py-2 px-5 bg-base-200 text-[.8rem] rounded-full">
                    {getClientName()}
                </div>
            </div>
            <Button size="sm" type="outline" onClick={logout} isLoading={isLoading}>
                Cerrar sesión
            </Button>
        </nav>
    )
}
export default Nav
