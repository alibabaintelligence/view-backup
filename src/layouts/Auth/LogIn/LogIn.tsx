import InputText from "@/components/InputText/Input"
import { useLogIn } from "./useLogIn"
import Button from "@/components/Button/Button"
import { Dispatch, SetStateAction } from "react"
import { TAuthWindow } from "../Auth.types"

interface Props {
    setAuthWindow: Dispatch<SetStateAction<TAuthWindow>>
}

const LogIn = ({ setAuthWindow }: Props) => {
    const {
        onSubmit,
        email,
        setEmail,
        password,
        setPassword,
        isLoading,
        onErrorEmail,
        onErrorPassword,
    } = useLogIn()

    return (
        <>
            <h1 className="text-2xl font-bold text-center w-full">
                Inicia sesión en <span className="text-red-400">admin.riko</span>
            </h1>
            <form
                onSubmit={onSubmit}
                className="flex w-full flex-col gap-[25px] my-[50px] mx-[0px]"
            >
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
            <div className={`flex flex-col gap-2 mt-[-30px] w-full`}>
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
                    Crear cuenta
                </Button>
            </div>
        </>
    )
}

export default LogIn
