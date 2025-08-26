export const priceValidChars = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "."]
export const integerValidChars = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"]

export const validateInputPrice = (price: string): string => {
    let parsed = ""
    let dotFound: boolean = false
    let charsAfterDot: number = 3 // 2 + 1 (counting dot)
    for (let i = 0; i < price.length; i++) {
        if (!priceValidChars.includes(price[i])) continue
        if (price[i] === ".") {
            if (dotFound) continue
            dotFound = true
        }

        if (dotFound) {
            if (charsAfterDot === 0) break

            charsAfterDot -= 1
        }

        parsed += price[i]
    }

    return parsed
}

export const convertStringPriceToNumber = (price: string): number => {
    let parsed = ""
    let dotFound: boolean = false
    let charsAfterDot: number = 3 // 2 + 1 (counting dot)
    for (let i = 0; i < price.length; i++) {
        if (!priceValidChars.includes(price[i])) continue
        if (price[i] === ".") {
            if (dotFound) continue
            dotFound = true
        }

        if (dotFound) {
            if (charsAfterDot === 0) break

            charsAfterDot -= 1
        }

        if (price[i] === ".") continue

        parsed += price[i]
    }

    let toNumber = parseInt(parsed)

    if (charsAfterDot === 3 || charsAfterDot === 2) {
        // No dot
        toNumber = toNumber * 100
    }
    if (charsAfterDot === 1) {
        // One decimal
        toNumber = toNumber * 10
    }

    return toNumber
}
