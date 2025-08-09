import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { IClient } from "@/shared/interfaces/clients/clients.interfaces"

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
