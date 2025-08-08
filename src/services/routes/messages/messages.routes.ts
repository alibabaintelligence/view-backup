import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { IMessage } from "@/shared/interfaces/messages/messages.interfaces"

export interface IGetCustomerMessagesFromBusinessData {
    messages: IMessage[]
}
export interface IGetCustomerMessagesFromBusinessArgs {
    buid: string
    custuid: string
    page: number
}

export const getCustomerMessagesFromBusinessEndpoint: ENDPOINT<
    null,
    IGetCustomerMessagesFromBusinessArgs,
    IGetCustomerMessagesFromBusinessData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetCustomerMessagesFromBusinessData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al obtener los mensajes")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al obtener los mensajes")
            res = [null, error]
            return res
        }

        const params = new URLSearchParams()
        params.append("page", urlArgs.page.toString())

        const axiosRes = await axios.get(
            `/v1/messages/customer/${urlArgs.buid}/${urlArgs.custuid}`,
            {
                params,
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

        const data: IGetCustomerMessagesFromBusinessData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
