export interface ICategoryModifierReduced {
    uid: string
    cat: Date
    name: string
    agent_id: string
    required: boolean
    min_select: number
    max_select: number
}

export type TModItemRelation = "modify" | "exclude"

export interface ICategoryModifierItemComplete {
    uid: string
    cat: Date
    name: string
    agent_id: string
    price: number
    condition: TModItemRelation | null
}

export type TModExceptionRelation = "include" | "modify" | "exclude"

export interface ICategoryModifierComplete {
    uid: string
    name: string
    agent_id: string
    cat: Date
    required: boolean
    min_select: number
    max_select: number
    relation_exception: TModExceptionRelation | null
    items: ICategoryModifierItemComplete[] | null
}

export interface ICategorySubItemComplete extends Omit<ICategoryItemComplete, "multi_families"> {
    conditions: ICategoryModifierItemComplete[] | null
}

export interface ICategoryItemFamilyComplete {
    uid: string
    name: string
    min_select: number
    max_select: number
    items: ICategorySubItemComplete[]
}

export interface ICategoryItemComplete {
    uid: string
    cat: Date
    name: string
    agent_id: string
    price: number
    description: string
    is_active: boolean
    is_multi_item: boolean
    modifiers: ICategoryModifierComplete[] | null
    multi_families: ICategoryItemFamilyComplete[] | null
}

export interface ICategoryItemReduced {
    uid: string
    cat: Date
    name: string
    agent_id: string
    is_active: boolean
    price: number
}
export interface ICategory {
    uid: string
    cat: Date
    name: string
    agent_id: string
    items: ICategoryItemReduced[]
    modifiers: ICategoryModifierReduced[]
}
