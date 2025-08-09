import { ChangeEvent, useContext, useEffect, useRef, useState } from "react"
import MagnifyingGlassIcon from "@/components/Icons/magnifying-glass"
import styles from "./Search.module.css"
import { ConversationsContext } from "../../Conversations.context"
import { useConversations } from "../../useConversations"

const Search = () => {
    const [search, setSearch] = useState<string>("")
    const [isFocus, setIsFocus] = useState<boolean>(false)

    const { pageConversations } = useContext(ConversationsContext)

    const { getMyBusinessCustomers } = useConversations()

    const lastSearchCountedToFetch = useRef<string>("")
    const currentSearchState = useRef<string>("")
    const isTimerOn = useRef<boolean>(false)

    const loadCustomersWithSearch = (): void => {
        pageConversations.current = 0
        getMyBusinessCustomers(currentSearchState.current)
    }

    const initTimer = (): void => {
        if (isTimerOn.current) return
        isTimerOn.current = true
        lastSearchCountedToFetch.current = currentSearchState.current

        const t = setTimeout(() => {
            clearTimeout(t)
            isTimerOn.current = false
            if (currentSearchState.current !== lastSearchCountedToFetch.current) {
                initTimer()
                return
            }
            loadCustomersWithSearch()
        }, 1000)
    }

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
                        currentSearchState.current = e.target.value
                        initTimer()
                        setSearch(e.target.value)
                    }}
                    placeholder="Buscar por nombre o teléfono"
                />
            </label>
        </div>
    )
}

export default Search
