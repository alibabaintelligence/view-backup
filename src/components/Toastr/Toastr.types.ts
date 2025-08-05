export type TToastrTypes = "info" | "success" | "error"

export interface IToastr {
    type: TToastrTypes
    text: string
    id?: string
}
