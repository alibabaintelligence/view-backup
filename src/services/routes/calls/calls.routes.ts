import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { ICall, ICallReduced } from "@/shared/interfaces/calls/calls.interfaces"

export interface IGetMyBusinessCallsArgs {
    buid: string
}
export interface IGetMyBusinessCallsData {
    calls: ICallReduced[]
}

export const getMyBusinessCallsEndpoint: ENDPOINT<
    null,
    IGetMyBusinessCallsArgs,
    IGetMyBusinessCallsData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetMyBusinessCallsData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al obtener las llamadas")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al obtener las llamadas")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.get(`/v1/calls/get-all/${urlArgs.buid}`, {
            headers: {
                "X-CSRF-TOKEN": getCookie("csrf_access_token"),
            },
        })
        const responseData: ENDPOINT_RESPONSE_DATA = axiosRes.data

        if (axiosRes.status > 299) {
            const error: Error = new Error(responseData.msg)
            res = [null, error]
            return res
        }

        const data: IGetMyBusinessCallsData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IGetABusinessCallArgs {
    buid: string
    call_uid: string
}

interface IGetABusinessCallData {
    call: ICall
}

export const getABusinessCallEndpoint: ENDPOINT<
    null,
    IGetABusinessCallArgs,
    IGetABusinessCallData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetABusinessCallData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al obtener las llamadas")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al obtener las llamadas")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.get(`/v1/calls/get/${urlArgs.buid}/${urlArgs.call_uid}`, {
            headers: {
                "X-CSRF-TOKEN": getCookie("csrf_access_token"),
            },
        })
        const responseData: ENDPOINT_RESPONSE_DATA = axiosRes.data

        if (axiosRes.status > 299) {
            const error: Error = new Error(responseData.msg)
            res = [null, error]
            return res
        }

        const data: IGetABusinessCallData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
