import { IConsoleError, IConsoleLog, IConsoleTime } from "./console.interfaces";

let _ERROR: IConsoleError | null = null;
let _LOG: IConsoleLog | null = null;
let _TIME: IConsoleTime | null = null;

export const registerLogFunction = (fn: IConsoleLog) => {
    _LOG = fn;
};
export const registerErrorFunction = (fn: IConsoleError) => {
    _ERROR = fn;
};
export const registerTimeFunction = (fn: IConsoleTime) => {
    _TIME = fn;
};

export type TGlobalAddLog = "error" | "log" | "time" | "internal"; // internal is literally just for internal use...

export const addGlobalLog = (
    log: TGlobalAddLog,
    ...payload: Parameters<IConsoleLog | IConsoleError | IConsoleTime>
) => {
    if (log === "log" && _LOG !== null) {
        _LOG(...payload as Parameters<IConsoleLog>);
        return;
    }
    if (log === "error" && _ERROR !== null) {
        _ERROR(...payload as Parameters<IConsoleError>);
        return;
    }
    if (log === "time" && _TIME !== null) {
        _TIME(...payload as Parameters<IConsoleTime>);
        return;
    }
};
