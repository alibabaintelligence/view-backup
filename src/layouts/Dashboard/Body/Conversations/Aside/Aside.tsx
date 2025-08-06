import styles from "./Aside.module.css"
import Conversation from "./Conversation/Conversation"
import Search from "./Search/Search"

const Aside = () => {
    return (
        <aside className={styles.aside}>
            <Search />
            <div className={styles.scroller}>
                <Conversation
                    conversation={{
                        name: "Lorem",
                        uid: "1",
                        phone_country_code: "52",
                        phone_number: "4423723456",
                    }}
                />
            </div>
        </aside>
    )
}
export default Aside
