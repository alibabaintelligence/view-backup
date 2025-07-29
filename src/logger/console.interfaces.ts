import { ENDPOINT_RESPONSE } from "@/shared/interfaces/endpoints.interfaces";
import { ILog } from "@/shared/interfaces/logs.interfaces";

export interface IConsoleError {
    (error: Error, id: string): void;
}
export interface IConsoleLog {
    (log: ILog): void;
}
export interface IConsoleTime {
    (msg: string, res: any): void;
}
export interface IConsoleEndpoint {
    (response: ENDPOINT_RESPONSE<any>, duration: number): void;
}