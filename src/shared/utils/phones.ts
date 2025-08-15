export const formatPhoneNumber = (phone: string): string => {
    if (phone === null) return "---"
    if (phone.trim() === "") return "---"

    const digits = phone.replace(/\D/g, "")

    if (digits.length !== 10) {
        return phone
    }

    // Format: 3 + 3 + 2 + 2
    const formatted = `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`
    return formatted
}
