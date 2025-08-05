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
            "/v1/client/session",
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
