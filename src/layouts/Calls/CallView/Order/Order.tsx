import CustomChooseConversationIcon from "@/components/Icons/custom/choose-conversation"
import UtensilsIcon from "@/components/Icons/utensils"
import CircleInfoIcon from "@/components/Icons/circle-info"
import PlusIcon from "@/components/Icons/plus"
import { useContext } from "react"
import { CallsContext } from "../../Calls.context"
import OrderSkeleton from "./Order.skeleton"
import styles from "./Order.module.css"
import { ICallContentFinalOrderItem } from "@/shared/interfaces/calls/calls.interfaces"
import JSONRenderer from "@/components/JSONRenderer/JSONRenderer"

const Order = () => {
    const { selectedCompleteCall, isLoadingGetCompleteCall } = useContext(CallsContext)

    const getItems = (): ICallContentFinalOrderItem[] => {
        try {
            if (selectedCompleteCall === null) return []
            if (selectedCompleteCall.content === null) return []
            return selectedCompleteCall.content.final_order.items
        } catch {
            return []
        }
    }

    if (isLoadingGetCompleteCall || selectedCompleteCall === null) return <OrderSkeleton />

    return (
        <div className={`${styles.container}`}>
            <div className={`${styles.top}`}>Orden final</div>
            <div className={`${styles.sub_container}`}>
                {getItems().length === 0 && (
                    <div className={styles.container_no_content}>
                        <CustomChooseConversationIcon />
                        <div>No se guardaron los items</div>
                    </div>
                )}
                {getItems().map((value: ICallContentFinalOrderItem, index: number) => {
                    return (
                        <div key={index} className={styles.item}>
                            <div className={styles.name}>
                                <div className={styles.name_title}>
                                    <div className="w-[20px] h-[20px] flex justify-center items-center">
                                        <UtensilsIcon className="fill-slate-300 w-full h-full" />
                                    </div>
                                    Nombre:
                                </div>
                                <div className={styles.name_value}>
                                    <JSONRenderer>{value.name}</JSONRenderer>
                                </div>
                            </div>
                            <div className={styles.name}>
                                <div className={styles.name_title}>
                                    <div className="w-[15px] h-[15px] flex justify-center items-center">
                                        <CircleInfoIcon className="fill-slate-300 w-full h-full" />
                                    </div>
                                    Descripción:
                                </div>
                                <div className={styles.name_value}>
                                    <JSONRenderer>
                                        {value.description || "No descripción"}
                                    </JSONRenderer>
                                </div>
                            </div>
                            <div className={styles.name}>
                                <div className={styles.name_title}>
                                    <div className="w-[15px] h-[15px] flex justify-center items-center">
                                        <PlusIcon className="fill-slate-300 w-full h-full" />
                                    </div>
                                    Cantidad:
                                </div>
                                <div className={styles.name_value}>{value.quantity}</div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default Order
