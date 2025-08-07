export type TClientPrivileges = "superadmin"

export interface IClient {
    uid: string
    first_name: string
    middle_names: string | null
    first_last_name: string
    other_last_names: string | null
    email: string
    phone_country_code: string
    phone_number: string
    full_phone_number: string
    privileges: TClientPrivileges[]
}
