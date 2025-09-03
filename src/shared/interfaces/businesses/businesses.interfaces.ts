export interface IBusiness {
    uid: string
    name_id: string
    nickname: string
    phone_country_code: string
    phone_number: string
    full_phone_number: string
    max_whatsapp_cancel_time: number
    wansoft_menu: string | null
    is_active: boolean
    schedule: string
}
export interface ICustomer {
    uid: string
    name: string | null
    phone_country_code: string
    phone_number: string
    full_phone_number: string
    msgs_unread: number
    last_message_at: Date
}
