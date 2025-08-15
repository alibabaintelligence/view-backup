export interface ICallReduced {
    cat: Date
    uid: string
    is_call_finalized: boolean
    seen: boolean
    customer_name: string | null
    customer_phone_country_code: string | null
    customer_phone_number: string | null
    customer_full_phone_number: string | null
}

export interface ICallContentConversation {
    message: string
    speaker: "assistant" | "user"
    timestamp: Date
    elapsed_time: number
}
export interface ICallContentFinalOrderItem {
    name: string
    quantity: number
    description: string | null
}
export interface ICallContentFinalOrder {
    items: ICallContentFinalOrderItem[]
}

export interface ICallContent {
    conversation: ICallContentConversation[]
    final_order: ICallContentFinalOrder
}

export interface ICall extends ICallReduced {
    content: ICallContent | null
    custuid: string
}
