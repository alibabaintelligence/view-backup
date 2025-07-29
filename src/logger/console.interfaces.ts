import { ENDPOINT_RESPONSE, ENDPOINT_RESPONSE_DATA } from "@/shared/interfaces/endpoints.interfaces";
import { ILog } from "@/shared/interfaces/logs.interfaces";

export interface IConsoleError {
    (error: Error, id: string): void;
}
export interface IConsoleLog {
    (log: ILog): void;
}
export interface IConsoleTime {
    (msg: string, res: ENDPOINT_RESPONSE_DATA): void;
}
export interface IConsoleEndpoint {
    (response: ENDPOINT_RESPONSE<ENDPOINT_RESPONSE_DATA>, duration: number): void;
}