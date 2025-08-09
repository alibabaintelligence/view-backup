import Button from "@/components/Button/Button"
import Switch from "@/components/Switch/Switch"
import RotateRightIcon from "@/components/Icons/rotate-right"
import EyeIcon from "@/components/Icons/eye"
import PenIcon from "@/components/Icons/pen"
import styles from "./Tools.module.css"
import { useContext } from "react"
import { ConversationsContext } from "../../Conversations.context"
import { formatPhoneNumber } from "@/shared/utils/phones"
import { useConversation } from "../../Aside/Conversation/useConversation"
import { ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"

const PlaceHolderSelectedCustomer = () => {
    return (
        <div className="flex gap-2 h-full">
            <div className="w-[30px] h-[30px] rounded-full bg-base-200-active"></div>
            <div className="flex flex-col justify-between">
                <div className="h-[10px] w-[80px] bg-base-200-active rounded-[6px]"></div>
                <div className="h-[10px] w-[50px] bg-base-200-active rounded-[6px]"></div>
            </div>
        </div>
    )
}

const Tools = () => {
    const {
        messages,
        currentConversation,
        isDevMode,
        setIsDevMode,
        setIsOpenModalEditName,
        clearWhenChangeConversation,
        setCurrentConversation,
        refMessageUidOfLastRefresh,
    } = useContext(ConversationsContext)

    const { getCustomerMessagesFromBusiness } = useConversation()

    const areToolsDisabled = messages.length === 0

    const getCurrentConversationName = (): string => {
        if (currentConversation === null) return ""
        if (currentConversation.name === null) return "👤 Cliente sin nombre"
        return currentConversation.name
    }

    const clickEditName = (): void => {
        setIsOpenModalEditName(true)
    }

    const refreshMsgs = (): void => {
        if (currentConversation === null) return

        const aux: string | null = messages.length === 0 ? null : messages[0].uid
        clearWhenChangeConversation()
        refMessageUidOfLastRefresh.current = aux
        setCurrentConversation((prev) => {
            if (prev === null) return null

            return {
                ...prev,
                msgs_unread: 0,
            }
        })
        getCustomerMessagesFromBusiness(currentConversation)
    }

    return (
        <div className={styles.tools}>
            <div>
                {currentConversation === null && <PlaceHolderSelectedCustomer />}
                {currentConversation !== null && (
                    <div className="flex gap-2 h-full items-center">
                        <div className="w-[30px] h-[30px] rounded-full bg-base-200-active"></div>
                        <div className="flex flex-col justify-between">
                            <div
                                onClick={clickEditName}
                                className="flex gap-[5px] items-center hover:bg-base-200 cursor-pointer px-[5px] ml-[-5px] rounded-[3px] w-fit"
                            >
                                <div className="text-[.76rem] text-slate-200">
                                    {getCurrentConversationName()}
                                </div>
                                <div className="w-[10px] h-[10px] flex items-center">
                                    <PenIcon
                                        width="10px"
                                        height="10px"
                                        className="fill-slate-200"
                                    />
                                </div>
                            </div>
                            <div className="text-[.6rem] text-slate-400">
                                +{currentConversation.phone_country_code}{" "}
                                {formatPhoneNumber(currentConversation.phone_number)}
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="flex gap-[40px] items-center">
                <div className="flex gap-2 items-center">
                    <div className="text-[.8rem] flex gap-2 items-center">
                        <EyeIcon width="17px" height="17px" className={styles.eye_icon} />
                        desarrollador
                    </div>
                    <Switch
                        value={isDevMode}
                        setValue={() => {
                            setIsDevMode((prev) => !prev)
                        }}
                        disabled={areToolsDisabled}
                    />
                </div>
                <Button
                    type="outline"
                    size="sm"
                    className={styles.refresh_btn}
                    disabled={areToolsDisabled}
                    onClick={refreshMsgs}
                >
                    <span className="flex items-center">
                        <RotateRightIcon
                            width="13"
                            height="13"
                            className="fill-slate-200 transition-colors"
                        />
                    </span>
                    <span>Actualizar</span>
                </Button>
            </div>
        </div>
    )
}

export default Tools
