export interface ICategoryModifierReduced {
    uid: string
    cat: Date
    name: string
    required: boolean
    min_select: number
    max_select: number
}

type TModItemRelation = "include" | "modify" | "exclude"

export interface ICategoryModifierItemComplete {
    uid: string
    name: string
    price: number
    condition: TModItemRelation | null
}

type TModExceptionRelation = "include" | "modify" | "exclude"

export interface ICategoryModifierComplete {
    uid: string
    name: string
    required: boolean
    min_select: number
    max_select: number
    relation_exception: TModExceptionRelation | null
    items: ICategoryModifierItemComplete[] | null
}

export interface ICategoryItemComplete {
    uid: string
    cat: Date
    name: string
    price: number
    description: string
    is_active: boolean
    is_multi_item: boolean
    modifiers: ICategoryModifierComplete[] | null
}

export interface ICategoryItemReduced {
    uid: string
    cat: Date
    name: string
    is_active: boolean
    price: number
}
export interface ICategory {
    uid: string
    cat: Date
    name: string
    items: ICategoryItemReduced[]
    modifiers: ICategoryModifierReduced[]
}
