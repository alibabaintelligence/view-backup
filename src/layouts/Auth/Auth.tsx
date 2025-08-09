import { useState } from "react"
import styles from "./Auth.module.css"
import LogIn from "./LogIn/LogIn"
import { TAuthWindow } from "./Auth.types"
import CreateAccount from "./CreateAccount/CreateAccount"

const AuthLayout = () => {
    const [authWindow, setAuthWindow] = useState<TAuthWindow>("log-in")

    return (
        <main className={styles.wrapper}>
            <div
                className={`${styles.card} ${authWindow === "log-in" ? "max-w-[400px]" : "max-w-[1000px]"}`}
            >
                {authWindow === "log-in" && <LogIn setAuthWindow={setAuthWindow} />}
                {authWindow === "create-account" && <CreateAccount setAuthWindow={setAuthWindow} />}
            </div>
        </main>
    )
}

export default AuthLayout
