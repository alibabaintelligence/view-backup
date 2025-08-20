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
}
