import InputText from "@/components/InputText/Input"
import styles from "./CreateAccount.module.css"
import { useCreateAccount } from "./useCreateAccount"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import Button from "@/components/Button/Button"

const CreateAccount = () => {
    const {
        onSubmit,
        email,
        password,
        firstName,
        middleNames,
        firstLastName,
        otherLastNames,
        phoneCountryCode,
        phoneNumber,
        setEmail,
        setPassword,
        setFirstName,
        setMiddleNames,
        setFirstLastName,
        setOtherLastNames,
        setPhoneCountryCode,
        setPhoneNumber,
        isLoading,
        onError,
    } = useCreateAccount()

    return (
        <>
            <h1 className="text-2xl font-bold text-center">
                Crea tu cuenta en <span className="text-red-400">admin.riko</span>
            </h1>
            <form onSubmit={onSubmit} className="flex flex-col gap-[25px] my-[50px] mx-[0px]">
                <InputText
                    required
                    type="email"
                    value={email}
                    setValue={setEmail}
                    id="auth-email-create-account"
                    label="Correo electrónico"
                    name="email"
                />
                <InputText
                    required
                    type="password"
                    value={password}
                    setValue={setPassword}
                    id="auth-password-login"
                    label="Contraseña"
                    name="password"
                />
                {onError !== null && (
                    <div className={styles.error}>
                        <CircleExclamationIcon width="15" height="15" type="error" />
                        <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                    </div>
                )}
                <Button isLoading={isLoading} btnType="submit" type="primary">
                    Crear cuenta
                </Button>
            </form>
        </>
    )
}

export default CreateAccount
