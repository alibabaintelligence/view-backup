import InputText from "@/components/InputText/Input"
import InfoIcon from "@/components/Icons/circle-info"
import styles from "./CreateAccount.module.css"
import { useCreateAccount } from "./useCreateAccount"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import ChevronLeftIcon from "@/components/Icons/chevron-left"
import LogoIcon from "@/components/Icons/custom/riko-logo"
import PhoneIcon from "@/components/Icons/phone-flip"
import { Dispatch, SetStateAction } from "react"
import { TAuthWindow } from "../Auth.types"
import DropDownSearch, { IValue } from "@/components/DropdownSearch/DropdownSearch"
import { COUNTRY_CODE, countryCodes, countryCodesArray } from "@/shared/utils/country-code"
import Button from "@/components/Button/Button"

interface Props {
    setAuthWindow: Dispatch<SetStateAction<TAuthWindow>>
}

const CreateAccount = ({ setAuthWindow }: Props) => {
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

    const getCodeObject = (): COUNTRY_CODE | null => {
        for (let i = 0; i < Object.keys(countryCodes).length; i++) {
            const key = Object.keys(countryCodes)[i]
            const value = countryCodes[key]
            if (value.code === phoneCountryCode) return value
        }
        return null
    }
    const getCodeText = (): string | null => {
        if (phoneCountryCode === "") return null
        const cod = getCodeObject()
        if (cod === null) return null
        return `+${cod?.code} ${cod?.name}`
    }

    return (
        <div className="w-full mb-[50px] flex h-fit">
            <div className="w-[200px] rounded-lg h-auto bg-base-400 overflow-hidden"></div>
            <div className="flex-1 h-fit py-[10px] px-[20px]">
                <h1 className="text-2xl font-bold text-left w-full flex items-center gap-3">
                    <div className="bg-red-500 rounded-full w-[25px] h-[25px] flex justify-center items-center">
                        <LogoIcon width="20" height="20" />
                    </div>
                    Crear cuenta en <span className="text-red-400">admin.riko</span>
                </h1>
                <div className="w-full mt-3">
                    <button
                        className="flex items-center gap-2 hover:bg-base-200 transition-colors text-[.8rem] rounded-md px-2 py-1"
                        onClick={() => {
                            setAuthWindow("log-in")
                        }}
                    >
                        <ChevronLeftIcon width="12.5" height="12.5" className="fill-slate-200" />
                        iniciar sesión
                    </button>
                </div>
                <form onSubmit={onSubmit} className="flex flex-col gap-[25px] mt-[20px] mx-[0px]">
                    <div className="text-slate-200 mb-[-8px] text-[.9rem] flex gap-2 items-center">
                        <span>
                            <InfoIcon width="15" height="15" className="fill-slate-200" />
                        </span>
                        <span>Información:</span>
                    </div>
                    <div className="w-full flex gap-2">
                        <div className="w-full flex gap-2 flex-col">
                            <InputText
                                required
                                type="text"
                                value={firstName}
                                setValue={setFirstName}
                                id="auth-first-name-create-account"
                                label="Nombre*"
                                name="first-name"
                            />
                            <InputText
                                required
                                type="text"
                                value={firstLastName}
                                setValue={setFirstLastName}
                                id="auth-first-last-name-create-account"
                                label="Primer apellido*"
                                name="first-last-name"
                            />
                        </div>
                        <div className="w-full flex gap-2 flex-col">
                            <InputText
                                type="text"
                                value={middleNames}
                                setValue={setMiddleNames}
                                id="auth-middle-names-create-account"
                                label="Segundo nombre"
                                name="middle-name"
                            />
                            <InputText
                                type="text"
                                value={otherLastNames}
                                setValue={setOtherLastNames}
                                id="auth-other-last-names-create-account"
                                label="Segundo apellido"
                                name="other-last-names"
                            />
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-[-10px] px-1">
                        <div className="text-slate-400 text-[.8rem]">* Obligatorio</div>
                    </div>
                    <div className="text-slate-200 mb-[-8px] text-[.9rem] flex gap-2 items-center">
                        <span>
                            <InfoIcon width="15" height="15" className="fill-slate-200" />
                        </span>
                        <span>Cuenta:</span>
                    </div>
                    <div className="w-full flex gap-2">
                        <InputText
                            type="email"
                            value={email}
                            setValue={setEmail}
                            id="auth-email-create-account"
                            label="Correo electrónico"
                            name="email"
                        />
                        <InputText
                            type="password"
                            value={password}
                            setValue={setPassword}
                            id="auth-password-create-account"
                            label="Contraseña"
                            name="password"
                        />
                    </div>
                    <div className="text-slate-200 mb-[-8px] text-[.9rem] flex gap-2 items-center mt-[5px]">
                        <span>
                            <PhoneIcon width="15" height="15" className="fill-slate-200" />
                        </span>
                        <span>Teléfono:</span>
                    </div>
                    <div className="w-full flex gap-2">
                        <DropDownSearch
                            selectedValueKey={phoneCountryCode}
                            list={countryCodesArray}
                            placeholderBtn="Código país"
                            value={getCodeText()}
                            setValue={(val: IValue) => {
                                setPhoneCountryCode(val.key)
                            }}
                            placeholderFilter="Busca por tu país"
                        />
                        <InputText
                            required
                            type="text"
                            value={phoneNumber}
                            setValue={setPhoneNumber}
                            id="auth-phone-create-account"
                            label="Teléfono"
                            name="business-phone"
                            maxLength={10}
                            isNumeric
                        />
                    </div>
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
            </div>
        </div>
    )
}

export default CreateAccount
