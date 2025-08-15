import PenIcon from "@/components/Icons/pen"
import styles from "./Tools.module.css"
import { useContext } from "react"
import { CallsContext } from "../../../Calls.context"
import { formatPhoneNumber } from "@/shared/utils/phones"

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
    const { selectedCompleteCall, setIsOpenModalEditName, isLoadingGetCompleteCall } =
        useContext(CallsContext)

    const getCurrentConversationName = (): string => {
        if (selectedCompleteCall === null) return ""
        if (selectedCompleteCall.customer_name === null) return "👤 Cliente sin nombre"
        return selectedCompleteCall.customer_name
    }

    const clickEditName = (): void => {
        setIsOpenModalEditName(true)
    }

    return (
        <div className={styles.tools}>
            <div>
                {isLoadingGetCompleteCall && <PlaceHolderSelectedCustomer />}
                {!isLoadingGetCompleteCall && (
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
                                +{selectedCompleteCall?.customer_phone_country_code}{" "}
                                {formatPhoneNumber(
                                    selectedCompleteCall?.customer_phone_number || ""
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Tools
