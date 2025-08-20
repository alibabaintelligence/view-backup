export interface ICategoryItemReduced {
    uid: string
    cat: Date
    name: string
    human_id: string
    is_active: boolean
    price: number
}
export interface ICategory {
    uid: string
    cat: Date
    name: string
    items: ICategoryItemReduced[]
}
