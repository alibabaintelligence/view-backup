interface IUseItemsRes {}

interface IUseItems {
    (): IUseItemsRes
}

export const useItems: IUseItems = () => {
    return {}
}
