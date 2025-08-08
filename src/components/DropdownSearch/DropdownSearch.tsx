import { ChangeEvent, useEffect, useRef, useState } from "react"
import styles from "./DropdownSearch.module.css"
import ChevronDwon from "@/components/Icons/chevron-down"
import MagnifyingGlassIcon from "@/components/Icons/magnifying-glass"

export interface IValue {
    key: string
    value: string
}

interface Props {
    value: any | null
    selectedValueKey: string | null
    setValue: (v: IValue) => any
    list: IValue[]
    placeholderFilter: string
    placeholderBtn: string
}

export default function DropDownSearch({
    value,
    setValue,
    list,
    placeholderFilter,
    placeholderBtn,
    selectedValueKey,
}: Props) {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [filter, setFilter] = useState<string>("")
    const [isFocusFilter, setIsFocusFilter] = useState<boolean>(false)
    const containerRef = useRef<HTMLDivElement | null>(null)
    const labelFilterRef = useRef<HTMLInputElement | null>(null)

    const clear = (): void => {
        if (isOpen) {
            labelFilterRef.current?.focus()
            return
        }

        setFilter("")
        setIsFocusFilter(false)
    }

    const doFiltering = (): IValue[] => {
        if (filter.trim() === "") return list
        return list.filter(
            (item: IValue) =>
                filter.toLowerCase().includes(item.value.toLowerCase()) ||
                item.value.toLowerCase().includes(filter.toLowerCase())
        )
    }

    useEffect(clear, [isOpen])

    return (
        <div
            ref={containerRef}
            className={styles.dropdown}
            tabIndex={-1}
            onBlur={() => {
                setTimeout(() => {
                    const currentFocus = document.activeElement
                    if (containerRef.current && containerRef.current.contains(currentFocus)) {
                        return
                    }
                    setIsOpen(false)
                }, 0)
            }}
        >
            <button
                role="button"
                type="button"
                onClick={() => {
                    setIsOpen((prev) => !prev)
                }}
                className={`${styles.dropdown_btn} ${isOpen && styles.dropdown_btn_open}`}
            >
                <div className={`${value === null && "text-slate-500"}`}>
                    {value === null && placeholderBtn}
                    {value !== null && value}
                </div>
                <div className={styles.dropdown_btn_icon}>
                    <ChevronDwon />
                </div>
            </button>
            {isOpen && (
                <div className={styles.dropdown_list}>
                    <div className={`${styles.container_search}`}>
                        <label
                            className={`${styles.search} ${isFocusFilter ? styles.outline : ""}`}
                            tabIndex={-1}
                            onFocus={() => {
                                setIsFocusFilter(true)
                            }}
                            onBlur={() => {
                                setIsFocusFilter(false)
                            }}
                        >
                            <div>
                                <MagnifyingGlassIcon
                                    width="15"
                                    height="15"
                                    className="fill-slate-200"
                                />
                            </div>
                            <input
                                type="text"
                                ref={labelFilterRef}
                                value={filter}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                    setFilter(e.target.value)
                                }}
                                placeholder={placeholderFilter}
                            />
                        </label>
                    </div>
                    {doFiltering().length === 0 && (
                        <div className={styles.no_result}>No se encontró ningún resultado</div>
                    )}
                    {doFiltering().map((item: { key: string; value: string }, index: number) => {
                        return (
                            <div
                                onClick={() => {
                                    setValue(item)
                                    setIsOpen(false)
                                }}
                                key={index}
                                className={`${styles.dropdown_list_item} ${item.key === selectedValueKey && styles.dropdown_list_item_selected}`}
                            >
                                {item.value}
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
