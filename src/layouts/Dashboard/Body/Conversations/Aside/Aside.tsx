import { Fragment, useContext } from "react"
import styles from "./Aside.module.css"
import AsideSkeleton from "./Aside.skeleton"
import Conversation from "./Conversation/Conversation"
import Search from "./Search/Search"
import { ConversationsContext } from "../Conversations.context"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"

const Aside = () => {
    const { conversations, isLoadingConversations } = useContext(ConversationsContext)

    return (
        <aside className={styles.aside}>
            <Search />
            <div className={styles.scroller}>
                {isLoadingConversations && <AsideSkeleton />}
                {!isLoadingConversations && (
                    <>
                        {conversations.length === 0 && (
                            <div className="w-full text-center text-[.8rem] text-slate-200">
                                Aún no hay conversaciones
                            </div>
                        )}
                        {conversations.map((value: ICustomer, index: number) => {
                            return (
                                <Fragment key={index}>
                                    <Conversation conversation={value} />
                                </Fragment>
                            )
                        })}
                    </>
                )}
            </div>
        </aside>
    )
}
export default Aside
