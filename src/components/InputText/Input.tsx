import { Dispatch, SetStateAction, useState, useRef, useEffect } from "react"
import styles from "./Input.module.css"
import Icons from "./Input.icons"

interface Props {
    type: "text" | "email" | "password"
    value: string
    setValue: Dispatch<SetStateAction<string>> | ((newValue: string) => void)
    label: string
    id: string
    name: string
    isTextArea?: boolean
    required?: boolean
    maxLength?: number
    className?: string
    classNameParent?: string
    labelClassNameNotOpen?: string
    labelClassNameOpen?: string
    disabled?: boolean
    onError?: string | null
    isNumeric?: boolean
    isUpperCase?: boolean
    clearError?: () => any
    onBlurCallback?: () => any
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
    classNameValue?: string
    labelOpening?: boolean
}

const InputText = ({
    type,
    value,
    setValue,
    required = false,
    isTextArea = false,
    disabled = false,
    onError = null,
    clearError = () => {},
    onBlurCallback = () => {},
    label,
    className,
    classNameParent,
    labelClassNameNotOpen = "",
    labelClassNameOpen = "",
    isNumeric = false,
    isUpperCase = false,
    maxLength = 99999999999999,
    id,
    name,
    onKeyDown,
    classNameValue,
    labelOpening = true,
}: Props) => {
    const [open, setOpen] = useState<boolean>(false)
    const hasClicked = useRef<boolean>(false)
    const isOnFocus = useRef<boolean>(false)

    const inputRef = useRef<HTMLInputElement>(null)
    const textAreaRef = useRef<HTMLTextAreaElement>(null)

    useEffect(() => {
        if (value !== "" && !hasClicked.current) {
            setOpen(true)
        }

        // Need to close
        if (value === "" && !isOnFocus.current) {
            setOpen(false)
            hasClicked.current = false
        }
        // eslint-disable-next-line
    }, [value, hasClicked.current])

    const [isShown, setIsShown] = useState<boolean>(false)

    return (
        <div className={`flex flex-col w-full ${classNameParent}`}>
            <div
                className={`${styles.wrapper} ${className} ${onError !== null && styles.on_error}`}
                tabIndex={-1}
                onFocus={() => {
                    hasClicked.current = true
                    isOnFocus.current = true
                    setOpen(true)
                    if (inputRef.current != null) {
                        ;(inputRef.current as any).focus()
                    }
                    if (textAreaRef.current != null) {
                        ;(textAreaRef.current as any).focus()
                    }
                }}
                onBlur={() => {
                    isOnFocus.current = false
                    if (value === "") {
                        setOpen(false)
                    }
                }}
            >
                {!isTextArea && (
                    <div className="flex gap-1 items-center relative">
                        <input
                            name={name}
                            ref={inputRef}
                            type={type === "password" ? (isShown ? "text" : "password") : type}
                            required={required}
                            autoComplete="off"
                            {...(isNumeric && { pattern: "[0-9]*", inputMode: "numeric" })}
                            id={id}
                            maxLength={maxLength}
                            value={value}
                            className={`${styles.text} ${classNameValue}`}
                            onChange={(e) => {
                                let inputValue = e.target.value

                                // Si isNumeric es true, filtra solo los números
                                if (isNumeric) {
                                    inputValue = inputValue.replace(/[^0-9]/g, "") // Elimina todo lo que no sea un número
                                }
                                if (isUpperCase) {
                                    inputValue = inputValue.toUpperCase()
                                }
                                setValue(inputValue)
                                clearError()
                            }}
                            onBlur={onBlurCallback}
                            disabled={disabled}
                            onKeyDown={onKeyDown}
                        />
                        {type === "password" && (
                            <div className="ml-2" onClick={() => setIsShown(!isShown)}>
                                <Icons
                                    width="20"
                                    height="20"
                                    type={isShown ? "eye" : "eye-slash"}
                                    className={`cursor-pointer ${styles.eye}`}
                                />
                            </div>
                        )}
                    </div>
                )}
                {isTextArea && (
                    <textarea
                        name={name}
                        ref={textAreaRef}
                        required={required}
                        autoComplete="off"
                        id={id}
                        maxLength={maxLength}
                        value={value}
                        className={styles.text}
                        onBlur={onBlurCallback}
                        onChange={(e) => {
                            setValue(e.target.value)
                            clearError()
                        }}
                        disabled={disabled}
                    />
                )}
                <label
                    htmlFor={"#" + id}
                    className={`${styles.label} ${isTextArea && styles.withTextArea} ${open && styles.open} text-slate-300 bg-base-100 transition-all ${!open && labelClassNameNotOpen} ${open && labelClassNameOpen} ${open && !labelOpening && "!text-transparent !bg-opacity-0 !bg-transparent"}`}
                    style={{
                        fontSize: open ? "11px" : "16px",
                    }}
                >
                    {label}
                </label>
            </div>
            {onError !== null && (
                <div className={styles.error}>
                    <Icons width="15" height="15" type="error" />
                    <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                </div>
            )}
        </div>
    )
}

export default InputText
