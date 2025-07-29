import { ENDPOINT_RESPONSE, ENDPOINT_RESPONSE_DATA } from "@/shared/interfaces/endpoints.interfaces";
import {
    IConsoleEndpoint,
    IConsoleError,
    IConsoleLog,
    IConsoleTime,
} from "./console.interfaces";
import { BASE_ROUTE_FATAL_RESPONSE } from "@/shared/toastr/base.toastr";
import { ILog } from "@/shared/interfaces/logs.interfaces";
import { addGlobalLog } from "./console.link";

export const ERROR: IConsoleError = (error: Error, id: string) => {
    addGlobalLog("error", error, id);
};
export const LOG: IConsoleLog = (log: ILog) => {
    addGlobalLog("log", log);
};
export const TIME: IConsoleTime = (msg: string, res: ENDPOINT_RESPONSE_DATA) => {
    addGlobalLog("time", msg, res);
};
export const ENDPOINT: IConsoleEndpoint = (response: ENDPOINT_RESPONSE<ENDPOINT_RESPONSE_DATA>, duration: number) => {
    const [data, error, id, status] = response;
    const msg = `[${id}] (status: ${status}): call in ${duration}ms`;
    TIME(msg, data);

    if (error !== null) {
        ERROR(error, id);
    }
    if (data === null) {
        ERROR(new Error(BASE_ROUTE_FATAL_RESPONSE), id);
        return;
    }

    // Check if can do logging
    const logs = data.logs;
    if (
        logs === null ||
        logs === undefined
    ) {
        return;
    }

    // Can do logging...
    for (let i = 0; i < logs.length; i++) {
        const log: ILog = logs[i];
        LOG(log);
    }
};

export const CONSOLE = {
    endpoint: ENDPOINT,
    error: ERROR,
    log: LOG
};
