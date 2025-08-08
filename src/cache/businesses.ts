export const CACHE_PREFERRED_BUSINESS = "pb"

export const getPreferredBusinessUIDCache = (): string | null => {
    try {
        const localPreferredBusinessUID: string | null =
            localStorage.getItem(CACHE_PREFERRED_BUSINESS)

        if (localPreferredBusinessUID === null) return null

        const parsedPreferredBusinessUID: string = JSON.parse(localPreferredBusinessUID)

        return parsedPreferredBusinessUID
    } catch (error) {
        console.error(error)
        return null
    }
}

export const setPreferredBusinessUIDCache = (preferredBusinessUID: string): void => {
    try {
        const stringifiedPreferredBusinessUID = JSON.stringify(preferredBusinessUID)

        localStorage.setItem(CACHE_PREFERRED_BUSINESS, stringifiedPreferredBusinessUID)
    } catch (error) {
        console.error(error)
    }
}

export const clearPreferredBusinessUIDCache = (): void => {
    try {
        localStorage.removeItem(CACHE_PREFERRED_BUSINESS)
    } catch (error) {
        console.error(error)
    }
}
