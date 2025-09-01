import { Fragment, useContext, useEffect, useRef } from "react"
import styles from "./Aside.module.css"
import AsideSkeleton from "./Aside.skeleton"
import Conversation from "./Conversation/Conversation"
import Search from "./Search/Search"
import { ConversationsContext } from "../Conversations.context"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"
import { useScroll } from "@/hooks/useScroll"
import { useConversations } from "../useConversations"
import Bounces from "@/components/Bounces/Bounces"

const Aside = () => {
    const {
        conversations,
        isLoadingConversations,
        pageConversations,
        canFetchMoreConversations,
        isLoadingMoreConversations,
    } = useContext(ConversationsContext)
    const { onScroll, unLock } = useScroll()
    const { getMyBusinessCustomers } = useConversations()

    const refScroller = useRef<HTMLDivElement | null>(null)

    const checkIfCanFetchMoreCustomers = (): void => {
        if (!canFetchMoreConversations.current) return
        pageConversations.current = pageConversations.current + 1

        // Fetch
        getMyBusinessCustomers()
    }

    // eslint-disable-next-line
    useEffect(unLock, [conversations])

    return (
        <aside className={styles.aside}>
            <Search />
            <div
                ref={refScroller}
                onScroll={() => {
                    onScroll(refScroller, checkIfCanFetchMoreCustomers)
                }}
                className={styles.scroller}
            >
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
                        {isLoadingMoreConversations && (
                            <div className={styles.loading_more_wrapper}>
                                <div className={styles.loading_more}>
                                    <Bounces />
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </aside>
    )
}
export default Aside
