import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { IClient, TClientPrivileges } from "@/shared/interfaces/clients/clients.interfaces"

export interface IGetAllClientsData {
    clients: IClient[]
}

export const getAllClientsEndpoint: ENDPOINT<null, null, IGetAllClientsData | null> = async () => {
    let res: ENDPOINT_RESPONSE<IGetAllClientsData | null> = [null, null]
    try {
        const axiosRes = await axios.get("/v1/client/all", {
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

        const data: IGetAllClientsData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export interface IEditClientData {
    client: IClient
}
export interface IEditClientBody {
    privileges: TClientPrivileges[]
    linked_businesses_uid: string[]
}
export interface IEditClientArgs {
    cuid: string
}

export const editClientEndpoint: ENDPOINT<
    IEditClientBody,
    IEditClientArgs,
    IEditClientData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IEditClientData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al editar al client")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al editar al client")
            res = [null, error]
            return res
        }

        if (!body) {
            const error: Error = new Error("Error al editar al client")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/client/edit/${urlArgs.cuid}`, body, {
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

        const data: IEditClientData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
