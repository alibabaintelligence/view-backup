import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { IClient } from "@/shared/interfaces/clients/clients.interfaces"
import { getCookie } from "@/shared/utils/token"

export interface IGetSessionData {
    client: IClient | null
}

export const getSessionEndpoint: ENDPOINT<null, null, IGetSessionData | null> = async () => {
    let res: ENDPOINT_RESPONSE<IGetSessionData | null> = [null, null]
    try {
        const axiosRes = await axios.post(
            "/v1/client/",
            {},
            {
                headers: {
                    "X-CSRF-TOKEN": getCookie("csrf_access_token"),
                },
            }
        )
        const responseData: ENDPOINT_RESPONSE_DATA = axiosRes.data

        if (axiosRes.status > 299) {
            const error: Error = new Error(responseData.msg)
            res = [null, error]
            return res
        }

        const data: IGetSessionData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export interface ILogInData {
    client: IClient | null
}
export interface ILogInBody {
    email: string
    password: string
}

export const logInEndpoint: ENDPOINT<ILogInBody, null, ILogInData | null> = async (param) => {
    let res: ENDPOINT_RESPONSE<ILogInData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al iniciar sesión")
            res = [null, error]
            return res
        }

        const { body } = param

        if (!body) {
            const error: Error = new Error("Error al iniciar sesión")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post("/v1/client/login", body, {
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

        const data: ILogInData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export const logOutEndpoint: ENDPOINT<null, null, null> = async () => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        const axiosRes = await axios.post(
            "/v1/client/logout",
            {},
            {
                headers: {
                    "X-CSRF-TOKEN": getCookie("csrf_access_token"),
                },
            }
        )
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
