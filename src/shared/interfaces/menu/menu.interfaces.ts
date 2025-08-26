export interface ICategoryModifierReduced {
    uid: string
    cat: Date
    name: string
    required: boolean
    min_select: number
    max_select: number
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
