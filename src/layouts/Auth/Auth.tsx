import InputText from "@/components/InputText/Input"
import styles from "./Auth.module.css"
import { useAuth } from "./useAuth"
import Button from "@/components/Button/Button"

const AuthLayout = () => {
    const {
        onSubmit,
        email,
        setEmail,
        password,
        setPassword,
        isLoading,
        onErrorEmail,
        onErrorPassword,
    } = useAuth()

    return (
        <main className={styles.wrapper}>
            <div className={styles.card}>
                <h1 className="text-2xl font-bold text-center">
                    Inicia sesión en <span className="text-red-400">admin.riko</span>
                </h1>
                <form onSubmit={onSubmit} className={styles.form}>
                    <InputText
                        required
                        type="email"
                        value={email}
                        setValue={setEmail}
                        id="auth-email-login"
                        label="Correo electrónico"
                        name="email"
                        onError={onErrorEmail}
                    />
                    <InputText
                        required
                        type="password"
                        value={password}
                        setValue={setPassword}
                        id="auth-password-login"
                        label="Contraseña"
                        name="password"
                        onError={onErrorPassword}
                    />
                    <Button isLoading={isLoading} btnType="submit" type="primary">
                        Iniciar sesión
                    </Button>
                </form>
            </div>
        </main>
    )
}

export default AuthLayout
