import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context";
import { IConsoleError, IConsoleLog, IConsoleTime } from "@/logger/console.interfaces";
import { registerErrorFunction, registerLogFunction, registerTimeFunction } from "@/logger/console.link";
import { ENDPOINT_RESPONSE_DATA } from "@/shared/interfaces/endpoints.interfaces";
import { ILog } from "@/shared/interfaces/logs.interfaces";
import { useContext, useEffect } from "react";

interface IUseLogger {
    (): void;
}

export const useLogger: IUseLogger = () => {
    const {
        setLogs
    } = useContext(WrapperContext);

    const logFunction: IConsoleLog = (log: ILog) => {
        setLogs(prev => [
            ...prev,
            log
        ]);
    };
    const errorFunction: IConsoleError = (error: Error, id: string) => {
        const body = JSON.stringify(error.stack);

        setLogs(prev => [
            ...prev,
            {
                log: "error",
                name: `Error [${id}]: ${error.message}`,
                body
            }
        ]);
    };
    const timeFunction: IConsoleTime = (msg: string, res: ENDPOINT_RESPONSE_DATA) => {
        try {
            const body = JSON.stringify(res.data);
    
            setLogs(prev => [
                ...prev,
                {
                    log: "time",
                    name: msg,
                    body
                }
            ]);
        } catch(error) {
            errorFunction(error as Error, "timeFunction");
        }
    };

    useEffect(() => {
        registerLogFunction(logFunction);
        registerErrorFunction(errorFunction);
        registerTimeFunction(timeFunction);
    }, []);
    
    return {

    };
};
