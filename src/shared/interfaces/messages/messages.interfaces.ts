export type TMessageInception = "ai" | "customer"
export type TLogType = "error" | "info" | "system"

export interface ILog {
    cat: Date
    uid: string
    type: TLogType
    title: string
    body: string | null
}

export interface IMessage {
    cat: Date
    uid: string
    inception: TMessageInception
    text: string
    logs: ILog[]
}
