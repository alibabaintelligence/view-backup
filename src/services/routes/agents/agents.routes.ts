import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"

interface IUpdateMaxCancelBody {
    max_cancel_time: number
}

interface IUpdateMaxCancelArgs {
    buid: string
}

export const updateMaxCancelEndpoint: ENDPOINT<
    IUpdateMaxCancelBody,
    IUpdateMaxCancelArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el tiempo máximo de cancelación")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el tiempo máximo de cancelación")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el tiempo máximo de cancelación")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/agents/max-cancel-time/${urlArgs.buid}`, body, {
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

        res = [null, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IUpdateAgentActiveBody {
    agent_on_service: boolean
}

interface IUpdateAgentActiveArgs {
    buid: string
}

export const updateAgentActiveEndpoint: ENDPOINT<
    IUpdateAgentActiveBody,
    IUpdateAgentActiveArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el agente")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el agente")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el agente")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/agents/agent-on-service/${urlArgs.buid}`, body, {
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

        res = [null, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IUpdateAgentScheduleBody {
    schedule: string
}

interface IUpdateAgentScheduleArgs {
    buid: string
}

export const updateAgentScheduleEndpoint: ENDPOINT<
    IUpdateAgentScheduleBody,
    IUpdateAgentScheduleArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el agente")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el agente")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el agente")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/agents/agent-schedule/${urlArgs.buid}`, body, {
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

        res = [null, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
