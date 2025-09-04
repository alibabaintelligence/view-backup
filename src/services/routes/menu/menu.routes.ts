import {
    ENDPOINT,
    ENDPOINT_RESPONSE,
    ENDPOINT_RESPONSE_DATA,
} from "@/shared/interfaces/endpoints.interfaces"
import axios from "../../index"
import { getCookie } from "@/shared/utils/token"
import {
    ICategory,
    ICategoryItemComplete,
    ICategoryItemFamilyComplete,
    ICategoryItemReduced,
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
    ICategoryModifierReduced,
} from "@/shared/interfaces/menu/menu.interfaces"
import { TMenuDeleteType } from "@/layouts/Menu/Menu.types"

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
            const error: Error = new Error("Error al traer el menú")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al traer el menú")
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

interface IAddNewCategoryArgs {
    buid: string
}
interface IAddNewCategoryBody {
    category_name: string
    category_agent_id: string
}
interface IAddNewCategoryData {
    category: ICategory
}

export const addNewCategoryEndpoint: ENDPOINT<
    IAddNewCategoryBody,
    IAddNewCategoryArgs,
    IAddNewCategoryData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewCategoryData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al añadir la categoría")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al añadir la categoría")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al añadir la categoría")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/category/${urlArgs.buid}`, body, {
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

        const data: IAddNewCategoryData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IAddNewCategoryItemArgs {
    buid: string
}
interface IAddNewCategoryItemBody {
    catuid: string
    item_name: string
    item_price: number
    item_description: string
    item_agent_id: string
}
interface IAddNewCategoryItemData {
    item: ICategoryItemReduced
}

export const addNewCategoryItemEndpoint: ENDPOINT<
    IAddNewCategoryItemBody,
    IAddNewCategoryItemArgs,
    IAddNewCategoryItemData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewCategoryItemData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al añadir el platillo")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al añadir el platillo")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al añadir el platillo")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/category-item/${urlArgs.buid}`, body, {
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

        const data: IAddNewCategoryItemData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export interface IGetBusinessCategoryInfoArgs {
    buid: string
    catuid: string
}
export interface IGetBusinessCategoryInfoData {
    category: ICategory
}

export const getBusinessCategoryInfoEndpoint: ENDPOINT<
    null,
    IGetBusinessCategoryInfoArgs,
    IGetBusinessCategoryInfoData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetBusinessCategoryInfoData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al traer la información de la categoría")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al traer la información de la categoría")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.get(
            `/v1/menus/category-info/${urlArgs.buid}/${urlArgs.catuid}`,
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

        const data: IGetBusinessCategoryInfoData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IAddNewCategoryModifierBody {
    catuid: string
    name: string
    agent_id: string
    required: boolean
    min_select: number
    max_select: number
}

interface IAddNewCategoryModifierArgs {
    buid: string
}

interface IAddNewCategoryModifierData {
    modifier: ICategoryModifierReduced
}

export const addNewCategoryModifierEndpoint: ENDPOINT<
    IAddNewCategoryModifierBody,
    IAddNewCategoryModifierArgs,
    IAddNewCategoryModifierData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewCategoryModifierData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al añadir el modificador")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al añadir el modificador")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al añadir el modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/category-modifier/${urlArgs.buid}`, body, {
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

        const data: IAddNewCategoryModifierData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IUpdateCategoryModifierBody {
    name: string
    agent_id: string
    required: boolean
    min_select: number
    max_select: number
}

interface IUpdateCategoryModifierArgs {
    buid: string
    moduid: string
}

interface IUpdateCategoryModifierData {
    modifier: ICategoryModifierReduced
}

export const updateCategoryModifierEndpoint: ENDPOINT<
    IUpdateCategoryModifierBody,
    IUpdateCategoryModifierArgs,
    IUpdateCategoryModifierData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewCategoryModifierData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(
            `/v1/menus/category-modifier/${urlArgs.buid}/${urlArgs.moduid}`,
            body,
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

        const data: IAddNewCategoryModifierData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IEditNewCategoryArgs {
    buid: string
}
interface IEditNewCategoryBody {
    category_name: string
    category_agent_id: string
    catuid: string
}

export const editCategoryEndpoint: ENDPOINT<
    IEditNewCategoryBody,
    IEditNewCategoryArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar la categoría")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar la categoría")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar la categoría")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/category/${urlArgs.buid}`, body, {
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

export interface IGetBusinessCategoryItemInfoArgs {
    buid: string
    catuid: string
    itemuid: string
}
export interface IGetBusinessCategoryItemInfoData {
    item: ICategoryItemComplete
}

export const getBusinessCategoryItemInfoEndpoint: ENDPOINT<
    null,
    IGetBusinessCategoryItemInfoArgs,
    IGetBusinessCategoryItemInfoData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetBusinessCategoryItemInfoData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al traer la información del platillo")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al traer la información del platillo")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.get(
            `/v1/menus/item-info/${urlArgs.buid}/${urlArgs.catuid}/${urlArgs.itemuid}`,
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

        const data: IGetBusinessCategoryItemInfoData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

export interface IGetBusinessCategoryModifierInfoArgs {
    buid: string
    moduid: string
}
export interface IGetBusinessCategoryModifierInfoData {
    modifier: ICategoryModifierComplete
}

export const getBusinessCategoryModifierInfoEndpoint: ENDPOINT<
    null,
    IGetBusinessCategoryModifierInfoArgs,
    IGetBusinessCategoryModifierInfoData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IGetBusinessCategoryModifierInfoData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al traer la información del modificador")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al traer la información del modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.get(
            `/v1/menus/modifier-info/${urlArgs.buid}/${urlArgs.moduid}`,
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

        const data: IGetBusinessCategoryModifierInfoData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IAddNewCategoryModifierItemArgs {
    buid: string
}
interface IAddNewCategoryModifierItemBody {
    moduid: string
    mod_item_name: string
    mod_item_agent_id: string
    mod_item_price: number
}
interface IAddNewCategoryModifierItemData {
    item: ICategoryModifierItemComplete
}

export const addNewCategoryModifierItemEndpoint: ENDPOINT<
    IAddNewCategoryModifierItemBody,
    IAddNewCategoryModifierItemArgs,
    IAddNewCategoryModifierItemData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewCategoryModifierItemData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al añadir la opción")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al añadir la opción")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al añadir la opción")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/modifier-item/${urlArgs.buid}`, body, {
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

        const data: IAddNewCategoryModifierItemData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IAddNewExclusiveModifierBody {
    itemuid: string
    name: string
    agent_id: string
    required: boolean
    min_select: number
    max_select: number

    subitemuid: string | null
}

interface IAddNewExclusiveModifierArgs {
    buid: string
}

interface IAddNewExclusiveModifierData {
    modifier: ICategoryModifierComplete
}

export const addNewExclusiveModifierEndpoint: ENDPOINT<
    IAddNewExclusiveModifierBody,
    IAddNewExclusiveModifierArgs,
    IAddNewExclusiveModifierData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewExclusiveModifierData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al añadir el modificador")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al añadir el modificador")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al añadir el modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/item-modifier/${urlArgs.buid}`, body, {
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

        const data: IAddNewExclusiveModifierData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IAddEditExclusiveModifierBody {
    moduid: string
    itemuid: string
    required: boolean
    min_select: number
    max_select: number
    subitemuid: string | null
}

interface IAddEditExclusiveModifierArgs {
    buid: string
}

interface IAddEditExclusiveModifierData {
    modifier: ICategoryModifierComplete
}

export const addEditExclusiveModifierEndpoint: ENDPOINT<
    IAddEditExclusiveModifierBody,
    IAddEditExclusiveModifierArgs,
    IAddEditExclusiveModifierData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewExclusiveModifierData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/item-modifier/${urlArgs.buid}`, body, {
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

        const data: IAddNewExclusiveModifierData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IToggleExclusiveModifierBody {
    moduid: string
    itemuid: string
    relation: "exclude" | "include"
    subitemuid: string | null
}

interface IToggleExclusiveModifierArgs {
    buid: string
}

interface IToggleExclusiveModifierData {
    modifier: ICategoryModifierComplete
}

export const toggleExclusiveModifierEndpoint: ENDPOINT<
    IToggleExclusiveModifierBody,
    IToggleExclusiveModifierArgs,
    IToggleExclusiveModifierData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IToggleExclusiveModifierData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/toggle-modifier/${urlArgs.buid}`, body, {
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

        const data: IToggleExclusiveModifierData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IToggleExclusiveModifierItemBody {
    moditemuid: string
    itemuid: string
    relation: "exclude" | "include"
    subitemuid: string | null
}

interface IToggleExclusiveModifierItemArgs {
    buid: string
}

interface IToggleExclusiveModifierItemData {
    final_relation: "deleted" | "modify" | "exclude"
}

export const toggleExclusiveModifierItemEndpoint: ENDPOINT<
    IToggleExclusiveModifierItemBody,
    IToggleExclusiveModifierItemArgs,
    IToggleExclusiveModifierItemData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IToggleExclusiveModifierItemData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el modificador")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/toggle-modifier-item/${urlArgs.buid}`, body, {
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

        const data: IToggleExclusiveModifierItemData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IDeleteAnyItemBody {
    kind: TMenuDeleteType
    itemuid: string
    subitemuid: string | null
}
interface IDeleteAnyItemArgs {
    buid: string
}

export const deleteAnyItemEndpoint: ENDPOINT<IDeleteAnyItemBody, IDeleteAnyItemArgs, null> = async (
    param
) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al eliminar el registro")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al eliminar el registro")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al eliminar el registro")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/delete-any/${urlArgs.buid}`, body, {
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

interface IUpdateCategoryModifierItemArgs {
    buid: string
}
interface IUpdateCategoryModifierItemBody {
    moditemuid: string
    mod_item_name: string
    mod_item_agent_id: string
    mod_item_price: number
}
interface IUpdateCategoryModifierItemData {
    item: ICategoryModifierItemComplete
}

export const updateCategoryModifierItemEndpoint: ENDPOINT<
    IUpdateCategoryModifierItemBody,
    IUpdateCategoryModifierItemArgs,
    IUpdateCategoryModifierItemData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IUpdateCategoryModifierItemData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar la opción")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar la opción")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar la opción")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/modifier-item/${urlArgs.buid}`, body, {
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

        const data = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IUpdateCategoryItemArgs {
    buid: string
}
interface IUpdateCategoryItemBody {
    catitemuid: string
    item_name: string
    item_agent_id: string
    item_price: number
    item_description: string
    item_multi_item: boolean
    item_active: boolean
}
interface IUpdateCategoryItemData {
    item: ICategoryItemReduced
}

export const updateCategoryItemEndpoint: ENDPOINT<
    IUpdateCategoryItemBody,
    IUpdateCategoryItemArgs,
    IUpdateCategoryItemData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewCategoryItemData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el platillo")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el platillo")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el platillo")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/category-item/${urlArgs.buid}`, body, {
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

        const data: IAddNewCategoryItemData = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IUpdateExclusiveModifierItemArgs {
    buid: string
}
interface IUpdateExclusiveModifierItemBody {
    moditemuid: string
    catitemuid: string
    mod_item_price: number
    subitemuid: string | null
}

export const updateExclusiveModifierItemEndpoint: ENDPOINT<
    IUpdateExclusiveModifierItemBody,
    IUpdateExclusiveModifierItemArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar la opción")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar la opción")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar la opción")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(
            `/v1/menus/modifier-item-condition/${urlArgs.buid}`,
            body,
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

interface IAddNewFamilyArgs {
    buid: string
}
interface IAddNewFamilyBody {
    catitemuid: string
    name: string
    min_select: number
    max_select: number
}
interface IAddNewFamilyData {
    family: ICategoryItemFamilyComplete
}

export const addNewFamilyEndpoint: ENDPOINT<
    IAddNewFamilyBody,
    IAddNewFamilyArgs,
    IAddNewFamilyData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewFamilyData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al crear la familia")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al crear la familia")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al crear la familia")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/category-item-family/${urlArgs.buid}`, body, {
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

        const data = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface IEditFamilyArgs {
    buid: string
}
interface IEditFamilyBody {
    famuid: string
    name: string
    min_select: number
    max_select: number
}
interface IEditFamilyData {
    family: ICategoryItemFamilyComplete
}

export const editFamilyEndpoint: ENDPOINT<
    IEditFamilyBody,
    IEditFamilyArgs,
    IEditFamilyData | null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<IAddNewFamilyData | null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar la familia")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar la familia")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar la familia")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/category-item-family/${urlArgs.buid}`, body, {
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

        const data = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}

interface ILinkItemToFamilyArgs {
    buid: string
}
interface ILinkItemToFamilyBody {
    famuid: string
    parentitemuid: string
    subitemuid: string[]
}

export const linkItemToFamilyEndpoint: ENDPOINT<
    ILinkItemToFamilyBody,
    ILinkItemToFamilyArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al enlazar los platillos")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al enlazar los platillos")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al enlazar los platillos")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.post(`/v1/menus/subitems-to-family/${urlArgs.buid}`, body, {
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

        const data = responseData.data

        res = [data, null]
        return res
    } catch {
        res = [null, null]
        return res
    }
}
interface IEditExceptionRecursionPriceArgs {
    buid: string
}
interface IEditExceptionRecursionPriceBody {
    itemuid: string
    subitemuid: string
    price: number
}

export const editExceptionRecursionPriceEndpoint: ENDPOINT<
    IEditExceptionRecursionPriceBody,
    IEditExceptionRecursionPriceArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el precio")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el precio")
            res = [null, error]
            return res
        }
        if (!body) {
            const error: Error = new Error("Error al actualizar el precio")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/price-subitem/${urlArgs.buid}`, body, {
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

interface IDoForceMenuUpdateArgs {
    buid: string
}

export const doForceMenuUpdateEndpoint: ENDPOINT<null, IDoForceMenuUpdateArgs, null> = async (
    param
) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el menú")
            res = [null, error]
            return res
        }

        const { urlArgs } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el menú")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(
            `/v1/menus/force-update-menu/${urlArgs.buid}`,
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

interface IUpdateActiveCategoryItemBody {
    catitemuid: string
    status: boolean
}
interface IUpdateActiveCategoryItemArgs {
    buid: string
}

export const updateActiveCategoryItemEndpoint: ENDPOINT<
    IUpdateActiveCategoryItemBody,
    IUpdateActiveCategoryItemArgs,
    null
> = async (param) => {
    let res: ENDPOINT_RESPONSE<null> = [null, null]
    try {
        if (!param) {
            const error: Error = new Error("Error al actualizar el platillo")
            res = [null, error]
            return res
        }

        const { urlArgs, body } = param

        if (!urlArgs) {
            const error: Error = new Error("Error al actualizar el platillo")
            res = [null, error]
            return res
        }

        if (!body) {
            const error: Error = new Error("Error al actualizar el platillo")
            res = [null, error]
            return res
        }

        const axiosRes = await axios.put(`/v1/menus/update-active-item/${urlArgs.buid}`, body, {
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
