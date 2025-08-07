import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { IBusiness, ICustomer } from "@/shared/interfaces/businesses/businesses.interfaces"

export interface IUpdateCustomerNameBody {
    new_name: string
    buid: string
}
export interface IUpdateCustomerNameArgs {
    custuid: string
}
export interface IUpdateCustomerNameData {
    customer: ICustomer
}

export const updateCustomerNameEndpoint: ENDPOINT<
    IUpdateCustomerNameBody,
    IUpdateCustomerNameArgs,
    IUpdateCustomerNameData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IUpdateCustomerNameData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el nombre")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el nombre")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el nombre")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/customer/name/${urlArgs.custuid}`, body, {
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

        const data: IUpdateCustomerNameData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
