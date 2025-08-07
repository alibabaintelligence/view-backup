import { ChangeEvent, useState } from "react"
import MagnifyingGlassIcon from "@/components/Icons/magnifying-glass"
import styles from "./Search.module.css"

const Search = () => {
    const [search, setSearch] = useState<string>("")
    const [isFocus, setIsFocus] = useState<boolean>(false)

    return (
        <div className={styles.container}>
            <label
                className={`${styles.search} ${isFocus ? styles.outline : ""}`}
                tabIndex={-1}
                onFocus={() => {
                    setIsFocus(true)
                }}
                onBlur={() => {
                    setIsFocus(false)
                }}
            >
                <div>
                    <MagnifyingGlassIcon width="10" height="10" className="fill-slate-200" />
                </div>
                <input
                    type="text"
                    value={search}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        setSearch(e.target.value)
                    }}
                    placeholder="Buscar por nombre o teléfono"
                />
            </label>
        </div>
    )
}

export default Search
