export type TMsgInception = "ai" | "client";

export interface IMsg {
    text: string;
    inception: TMsgInception;
}
