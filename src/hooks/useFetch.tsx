import { CONSOLE } from "@/logger/console";
import { ENDPOINT_RESPONSE } from "@/shared/interfaces/endpoints.interfaces";
import { Dispatch, SetStateAction } from "react";

interface IUseFetchRes {
    <T>(
        endpoint: () => Promise<ENDPOINT_RESPONSE<T>>,
        setIsLoading?: Dispatch<SetStateAction<boolean>> | null
    ): Promise<ENDPOINT_RESPONSE<T> | null>;
}


interface IUseFetch {
    (): IUseFetchRes;
}

export const useFetch: IUseFetch = () => {

    const fetch = async <T,>(
        endpoint: () => Promise<ENDPOINT_RESPONSE<T>>,
        setIsLoading: Dispatch<SetStateAction<boolean>> | null = null
    ): Promise<ENDPOINT_RESPONSE<T> | null> => {
        if (setIsLoading) setIsLoading(true);
        const startTime = performance.now();
        const response = await endpoint();
        const endTime = performance.now();
        if (setIsLoading) setIsLoading(false);

        const durationMs = endTime - startTime;
        CONSOLE.endpoint(response, durationMs);

        const [data, error] = response;

        if (error !== null || data === null) return null;

        return response;
    };

    return fetch;
};
