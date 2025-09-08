import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import { IBusiness } from "@/shared/interfaces/businesses/businesses.interfaces"

export interface IGetAllBusinessesData {
    businesses: IBusiness[]
}

export const getAllBusinessesEndpoint: ENDPOINT<
    null,
    null,
    IGetAllBusinessesData | null
> = async () => {
    let res: ENDPOINT_RESPONSE<IGetAllBusinessesData | null> = [null, null]
    try {
        const axiosRes = await axios.get("/v1/business/all", {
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

        const data: IGetAllBusinessesData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export interface INewBusinessBody {
    name_id: string
    nickname: string
    phone_country_code: string
    phone_number: string
}
export interface INewBusinessData {
    business: IBusiness
}

export const newBusinessEndpoint: ENDPOINT<
    INewBusinessBody,
    null,
    INewBusinessData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<INewBusinessData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al crear un nuevo comercio")
            res = [null, error]
            return res
        }

        const { body } = param
        if (!body) {
            const error: Error = new Error("Error al crear un nuevo comercio")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post("/v1/business/new", body, {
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

        const data: INewBusinessData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export interface IUpdateBusinessBody {
    name_id: string
    nickname: string
    phone_country_code: string
    phone_number: string
    buid: string
}
export interface IUpdateBusinessData {
    business: IBusiness
}

export const updateBusinessEndpoint: ENDPOINT<
    IUpdateBusinessBody,
    null,
    IUpdateBusinessData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IUpdateBusinessData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el comercio")
            res = [null, error]
            return res
        }

        const { body } = param
        if (!body) {
            const error: Error = new Error("Error al actualizar el comercio")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put("/v1/business/update", body, {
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

        const data: IUpdateBusinessData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IUpdateABusinessArgs {
    buid: string
}

export const updateABusinessEndpoint: ENDPOINT<null, IUpdateABusinessArgs, null> = async (
    param
) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el comercio")
            res = [null, error]
            return res
        }

        const { urlArgs } = param
        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el comercio")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(
            `/v1/admin/update/${urlArgs.buid}`,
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
