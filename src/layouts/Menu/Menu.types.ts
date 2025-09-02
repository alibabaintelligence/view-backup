export type TMenuViews = "items" | "wansoft"

export interface IOpenModalDeleteAnyParams {
    name: string
    uid: string
    kind: TMenuDeleteType
}

export type TMenuDeleteType =
    | "category"
    | "modifier"
    | "modifier_item"
    | "category_item"
    | "recursion_category_item"
    | "family"
