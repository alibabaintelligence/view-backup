export const getCookie = (name: string): string | undefined => {
    try {
        const value = `; ${document.cookie}`
        const parts: string[] = value.split(`; ${name}=`)
        if (parts.length === 2) return parts.pop()?.split(";").shift()
    } catch (error) {
        console.error("Error in getCookie: ", error)
        return undefined
    }
}
