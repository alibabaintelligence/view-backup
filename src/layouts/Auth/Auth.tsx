import { useState } from "react"
import styles from "./Auth.module.css"
import LogIn from "./LogIn/LogIn"
import { TAuthWindow } from "./Auth.types"
import CreateAccount from "./CreateAccount/CreateAccount"
import Button from "@/components/Button/Button"

const AuthLayout = () => {
    const [authWindow, setAuthWindow] = useState<TAuthWindow>("log-in")

    return (
        <main className={styles.wrapper}>
            <div className={styles.card}>
                {authWindow === "log-in" && <LogIn />}
                {authWindow === "create-account" && <CreateAccount />}

                <div className="w-full flex flex-col gap-2 mt-[-30px]">
                    <div className="w-full flex items-center gap-2">
                        <div className="w-[50%] h-[2px] bg-base-200"></div>
                        <div className="text-base-200 text-[1rem]">O</div>
                        <div className="w-[50%] h-[2px] bg-base-200"></div>
                    </div>
                    <Button
                        onClick={() => {
                            setAuthWindow((prev) =>
                                prev === "create-account" ? "log-in" : "create-account"
                            )
                        }}
                        type="outline"
                        className="w-full mt-[10px]"
                    >
                        {authWindow === "log-in" && "Crear cuenta"}
                        {authWindow === "create-account" && "Inicia sesión"}
                    </Button>
                </div>
            </div>
        </main>
    )
}

export default AuthLayout
