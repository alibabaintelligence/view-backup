export type TMessageInception = "ai" | "customer"

export interface IMessage {
    cat: Date
    uid: string
    inception: TMessageInception
    text: string
}
