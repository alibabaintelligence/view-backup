import styles from "./Auth.module.css"
import LogIn from "./LogIn/LogIn"

const AuthLayout = () => {
    return (
        <main className={styles.wrapper}>
            <div className={styles.card}>
                <LogIn />
            </div>
        </main>
    )
}

export default AuthLayout
