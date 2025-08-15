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
export interface ICall extends ICallReduced {
    content: object | null
}
