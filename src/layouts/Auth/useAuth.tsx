interface IUseAuthRes {}
interface IUseAuth {
    (): IUseAuthRes
}

export const useAuth: IUseAuth = () => {
    return {}
}
