import { Fragment, useContext } from "react"
import styles from "./Container.module.css"
import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import { CallsContext } from "../../../Calls.context"
import ContainerSkeleton from "./Container.skeleton"
import Message from "./Message/Message"
import { ICallContentConversation } from "@/shared/interfaces/calls/calls.interfaces"

const Container = () => {
    const { isLoadingGetCompleteCall, selectedCompleteCall } = useContext(CallsContext)

    const getConversation = (): ICallContentConversation[] => {
        try {
            if (selectedCompleteCall === null) return []
            if (selectedCompleteCall.content === null) return []

            return selectedCompleteCall.content.conversation.slice().reverse()
        } catch {
            return []
        }
    }

    const displayNoConversation = selectedCompleteCall?.content === null
    const displaySkeleton = isLoadingGetCompleteCall

    return (
        <div
            className={styles.container}
            style={{
                paddingRight: getConversation().length > 0 ? "0px" : "20px",
            }}
        >
            {displaySkeleton && <ContainerSkeleton />}
            {displayNoConversation && (
                <div className={styles.container_no_conversation}>
                    <CustomChooseConversationIcon />
                    <div>No se generó contenido</div>
                </div>
            )}
            {getConversation().length > 0 && (
                <>
                    <div className={styles.container_messages}>
                        {getConversation().map((value: ICallContentConversation, index: number) => {
                            return (
                                <Fragment key={index}>
                                    <Message amIFirstOne={index === 0} msg={value} />
                                </Fragment>
                            )
                        })}
                    </div>
                </>
            )}
        </div>
    )
}

export default Container
