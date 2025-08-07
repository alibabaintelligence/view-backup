import styles from "./Admin.module.css"
import AdminIcon from "@/components/Icons/user-tie"
import Home from "./Home/Home"
import { useContext } from "react"
import { AdminContext } from "./Admin.context"
import Tables from "./Tables/Tables"

const Admin = () => {
    const { adminWindow } = useContext(AdminContext)

    return (
        <div className={styles.admin}>
            <h1 className="text-[1.8rem] mb-4 text-slate-200 flex gap-2 items-center w-full">
                <span className="flex items-center">
                    <AdminIcon width="25" height="25" className="fill-slate-200" />
                </span>
                Admin
            </h1>
            <div className={styles.wrapper}>
                {adminWindow === "home" && <Home />}
                {adminWindow === "dashboard" && <Tables />}
            </div>
        </div>
    )
}
export default Admin
