import { ILog } from "./logs.interfaces";

export type ENDPOINT_RESPONSE<TData> = [
    data: TData,
    error: Error | null,
    id: string,
    status: number,
    logs: ILog[]
];

interface PARAMS<TBody = null, TParams = null> {
    urlArgs?: TParams;
    body?: TBody
};

export interface ENDPOINT<TBody = null, TParams = null, TData = null> {
    (params?: PARAMS<TBody, TParams>, forcedAPIURL?: string | undefined | null): () => Promise<ENDPOINT_RESPONSE<TData>>;
}

export interface ENDPOINT_RESPONSE_DATA {
    msg: string;
    data: any;
    logs: ILog[];
}
