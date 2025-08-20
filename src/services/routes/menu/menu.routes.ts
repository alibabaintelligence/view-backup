import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { ICategory } from "@/shared/interfaces/menu/menu.interfaces"

export interface IGetBusinessMenuArgs {
    buid: string
}
export interface IGetBusinessMenuData {
    menu: ICategory[]
}

export const getBusinessMenuEndpoint: ENDPOINT<
    null,
    IGetBusinessMenuArgs,
    IGetBusinessMenuData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetBusinessMenuData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al obtener el menú")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al obtener el menú")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.get(`/v1/menus/my/${urlArgs.buid}`, {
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

        const data: IGetBusinessMenuData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
