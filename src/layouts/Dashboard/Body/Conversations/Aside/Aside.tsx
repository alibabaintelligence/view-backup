import { Fragment, useContext } from "react"
import styles from "./Aside.module.css"
import AsideSkeleton from "./Aside.skeleton"
import Conversation from "./Conversation/Conversation"
import Search from "./Search/Search"
import { ConversationsContext } from "../Conversations.context"
import { IConversation } from "@/shared/interfaces/conversations/conversations.interfaces"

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
                                No hay conversaciones
                            </div>
                        )}
                        {conversations.map((value: IConversation, index: number) => {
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
