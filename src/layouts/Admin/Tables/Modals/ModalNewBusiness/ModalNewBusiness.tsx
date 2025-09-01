import PopUp from "@/components/PopUp/PopUp"
import styles from "./ModalNewBusiness.module.css"
import { useContext, useEffect } from "react"
import InputText from "@/components/InputText/Input"
import Button from "@/components/Button/Button"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import InfoIcon from "@/components/Icons/circle-info"
import PhoneIcon from "@/components/Icons/phone-flip"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import { useModalNewBusiness } from "./useModalNewBusiness"
import DropDownSearch, { IValue } from "@/components/DropdownSearch/DropdownSearch"
import { COUNTRY_CODE, countryCodes, countryCodesArray } from "@/shared/utils/country-code"

const ModalNewBusiness = () => {
    const { isOpenModalNewBusiness, setIsOpenModalNewBusiness, refBusinessToUpdate } =
        useContext(AdminContext)

    const {
        onSubmit,
        newNameId,
        setNewNameId,
        newName,
        setNewName,
        newPhoneCountryCode,
        setNewPhoneCountryCode,
        newPhone,
        setNewPhone,
        isLoading,
        setIsLoading,
        onError,
        setOnError,
        isModeUpdate,
        setIsModeUpdate,
    } = useModalNewBusiness()

    const clear = (): void => {
        setNewNameId("")
        setNewName("")
        setNewPhoneCountryCode("")
        setNewPhone("")
        setIsLoading(false)
        setOnError(null)
        setIsModeUpdate(false)
        refBusinessToUpdate.current = null
    }

    const hydrateData = (): void => {
        if (refBusinessToUpdate.current === null) return
        setNewNameId(refBusinessToUpdate.current.name_id)
        setNewName(refBusinessToUpdate.current.nickname)
        setNewPhoneCountryCode(refBusinessToUpdate.current.phone_country_code)
        setNewPhone(refBusinessToUpdate.current.phone_number)
        setIsModeUpdate(true)
    }

    useEffect(() => {
        if (!isOpenModalNewBusiness) return
        hydrateData()
        // eslint-disable-next-line
    }, [isOpenModalNewBusiness])

    const getCodeObject = (): COUNTRY_CODE | null => {
        for (let i = 0; i < Object.keys(countryCodes).length; i++) {
            const key = Object.keys(countryCodes)[i]
            const value = countryCodes[key]
            if (value.code === newPhoneCountryCode) return value
        }
        return null
    }

    const isDisabled = (): boolean => {
        if (newNameId.trim() === "") return true
        if (newName.trim() === "") return true
        if (newPhone.trim() === "") return true
        if (newPhoneCountryCode.trim() === "") return true
        if (newPhone.length !== 10) return true

        return false
    }

    const getCodeText = (): string | null => {
        if (newPhoneCountryCode === "") return null
        const cod = getCodeObject()
        if (cod === null) return null
        return `+${cod?.code} ${cod?.name}`
    }

    return (
        <PopUp clear={clear} isOpen={isOpenModalNewBusiness} setIsOpen={setIsOpenModalNewBusiness}>
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">
                    {isModeUpdate && "Editar comercio"}
                    {!isModeUpdate && "Nuevo comercio"}
                </div>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div className="text-slate-200 mb-[-8px] text-[.9rem] flex gap-2 items-center">
                        <span>
                            <InfoIcon width="15" height="15" className="fill-slate-200" />
                        </span>
                        <span>Información:</span>
                    </div>
                    <InputText
                        required
                        type="text"
                        value={newNameId}
                        setValue={(new_v: string) => {
                            let nv: string = ""

                            new_v = new_v.toLowerCase()

                            const validChars = [
                                "a",
                                "b",
                                "c",
                                "d",
                                "e",
                                "f",
                                "g",
                                "h",
                                "i",
                                "j",
                                "k",
                                "l",
                                "m",
                                "n",
                                "ñ",
                                "o",
                                "p",
                                "q",
                                "r",
                                "s",
                                "t",
                                "u",
                                "v",
                                "w",
                                "x",
                                "y",
                                "z",
                                "-",
                            ]

                            for (let i = 0; i < new_v.length; i++) {
                                if (!validChars.includes(new_v[i])) continue
                                nv += new_v[i]
                            }

                            setNewNameId(nv)
                        }}
                        id="new-name-id-business"
                        label="Nombre único"
                        name="business-name-id"
                        maxLength={128}
                        className={styles.input_wrapper}
                    />
                    <div className="flex justify-between items-center mt-[-10px] px-1">
                        <div className="text-slate-400 text-[.8rem]">
                            * Solo mínusculas y guiones
                        </div>
                        <div className="text-slate-400 text-[.8rem]">
                            Ej. <span className="underline">riko-delivery-mex</span>
                        </div>
                    </div>
                    <InputText
                        required
                        type="text"
                        value={newName}
                        setValue={setNewName}
                        id="new-name-business"
                        label="Nombre"
                        name="business-name"
                        maxLength={128}
                        className={styles.input_wrapper}
                    />
                    <div className="text-slate-200 mb-[-8px] text-[.9rem] flex gap-2 items-center mt-[5px]">
                        <span>
                            <PhoneIcon width="15" height="15" className="fill-slate-200" />
                        </span>
                        <span>Teléfono:</span>
                    </div>
                    <DropDownSearch
                        selectedValueKey={newPhoneCountryCode}
                        list={countryCodesArray}
                        placeholderBtn="Código país"
                        value={getCodeText()}
                        setValue={(val: IValue) => {
                            setNewPhoneCountryCode(val.key)
                        }}
                        placeholderFilter="Busca por tu país"
                    />
                    <InputText
                        required
                        type="text"
                        value={newPhone}
                        setValue={setNewPhone}
                        id="new-phone-business"
                        label="Teléfono"
                        name="business-phone"
                        maxLength={10}
                        className={styles.input_wrapper}
                        isNumeric
                    />
                    <div className="flex justify-between items-center mt-[-10px] px-1">
                        <div className="text-slate-400 text-[.8rem]">* 10 dígitos</div>
                    </div>

                    {onError !== null && (
                        <div className={styles.error}>
                            <CircleExclamationIcon width="15" height="15" type="error" />
                            <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                        </div>
                    )}

                    <Button
                        className="ml-auto mt-4 w-[170px]"
                        isLoading={isLoading}
                        btnType="submit"
                        type="primary"
                        disabled={isDisabled()}
                    >
                        {isModeUpdate && "Editar"}
                        {!isModeUpdate && "Añadir comercio"}
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default ModalNewBusiness
