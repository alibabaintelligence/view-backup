function parseIsoDatetime(dtstr: string): Date {
    const dt = dtstr.split(/[: T-]/).map(parseFloat)
    return new Date(Date.UTC(dt[0], dt[1] - 1, dt[2], dt[3] || 0, dt[4] || 0, dt[5] || 0, 0))
}

export const getLongDateFormat = (date: Date | number): string => {
    const dateFormat = new Date(date)

    const dd: string = String(dateFormat.getDate()).padStart(2, "0")
    const mm: string = dateFormat.toLocaleDateString("es-ES", { month: "long" })
    const yyyyDate: string = String(dateFormat.getFullYear())

    return dd + " de " + mm + " del " + yyyyDate
}

export const getFormalDateFormat = (date: Date | number): string => {
    const dateFormat = new Date(date)

    const day = String(dateFormat.getDate()).padStart(2, "0")
    const month = String(dateFormat.getMonth() + 1).padStart(2, "0")
    const year = dateFormat.getFullYear()

    return `${day}/${month}/${year}`
}

export const getHourFormat = (date?: Date | number): string => {
    if (!date) {
        return "Invalid Date" // Handle undefined/null cases
    }

    let dateFormat: Date

    try {
        dateFormat = parseIsoDatetime(new Date(date).toISOString())
    } catch (error) {
        dateFormat = new Date()
    }

    if (isNaN(dateFormat.getTime())) {
        dateFormat = new Date()
    }

    return `${
        dateFormat.getHours() > 12 ? dateFormat.getHours() - 12 : dateFormat.getHours()
    }:${String(dateFormat.getMinutes()).padStart(2, "0")} ${
        dateFormat.getHours() >= 12 ? "pm" : "am"
    }`
}

export const getCompleteDate = (date: Date) => {
    return `${getLongDateFormat(date)} a las ${getHourFormat(date)}`
}

export const getCompleteDateForConversations = (unParsedDate: Date) => {
    const parsedDate: Date = new Date(unParsedDate)
    const currentDate: Date = new Date()

    const dayInMiliseconds: number = 1000 * 60 * 60 * 24
    const minuteInMiliseconds: number = 1000 * 60

    const milisecondsDiffToText = [
        // dd/mm/yyyy
        {
            miliseconds: dayInMiliseconds,
            getText: (m: number) => {
                return getFormalDateFormat(unParsedDate)
            },
            ref: "day",
        },
        // 00:00 @m
        {
            miliseconds: minuteInMiliseconds,
            getText: (m: number) => {
                return getHourFormat(unParsedDate)
            },
            ref: "second",
        },
        // a moment
        {
            miliseconds: 1,
            getText: (_: number) => {
                return "Hace un momento"
            },
            ref: "moment",
        },
    ]

    const diffInMiliseconds = currentDate.getTime() - parsedDate.getTime()
    if (diffInMiliseconds < 0)
        return {
            text: "Hace un momento",
            lastRef: "moment",
        }

    for (let i = 0; i < milisecondsDiffToText.length; i++) {
        const target: number = milisecondsDiffToText[i].miliseconds
        if (diffInMiliseconds / target >= 1) {
            return {
                text: milisecondsDiffToText[i].getText(diffInMiliseconds),
                lastRef: milisecondsDiffToText[i].ref as Moments,
            }
        }
    }
    return {
        text: "Hace un momento",
        lastRef: "moment",
    }
}

type Moments = "year" | "month" | "week" | "day" | "hour" | "minute" | "second" | "moment"

export function getInTextMostRelevantDateInChat(unParsedDate: Date): {
    text: string
    lastRef: Moments
} {
    const parsedDate: Date = new Date(unParsedDate)
    const currentDate: Date = new Date()

    const dayInMiliseconds: number = 1000 * 60 * 60 * 24
    const hourInMiliseconds: number = 1000 * 60 * 60
    const minuteInMiliseconds: number = 1000 * 60
    const secondInMiliseconds: number = 1000

    const milisecondsDiffToText = [
        // dd/mm/yyyy hour
        {
            miliseconds: dayInMiliseconds,
            getText: (m: number) => {
                return getCompleteDate(unParsedDate)
            },
            ref: "day",
        },
        // hour
        {
            miliseconds: hourInMiliseconds,
            getText: (m: number) => {
                const rawNumber: number = Math.floor(m / hourInMiliseconds)
                return `${rawNumber} hora${rawNumber > 1 ? "s" : ""}`
            },
            ref: "hour",
        },
        // minute
        {
            miliseconds: minuteInMiliseconds,
            getText: (m: number) => {
                const rawNumber: number = Math.floor(m / minuteInMiliseconds)
                return `${rawNumber} minuto${rawNumber > 1 ? "s" : ""}`
            },
            ref: "minute",
        },
        // second
        {
            miliseconds: secondInMiliseconds,
            getText: (m: number) => {
                const rawNumber: number = Math.floor(m / secondInMiliseconds)
                return `${rawNumber} segundo${rawNumber > 1 ? "s" : ""}`
            },
            ref: "second",
        },
        // a moment
        {
            miliseconds: 1,
            getText: (_: number) => {
                return "Hace un momento"
            },
            ref: "moment",
        },
    ]

    const diffInMiliseconds = currentDate.getTime() - parsedDate.getTime()
    if (diffInMiliseconds < 0)
        return {
            text: "Hace un momento",
            lastRef: "moment",
        }

    for (let i = 0; i < milisecondsDiffToText.length; i++) {
        const target: number = milisecondsDiffToText[i].miliseconds
        if (diffInMiliseconds / target >= 1) {
            return {
                text: milisecondsDiffToText[i].getText(diffInMiliseconds),
                lastRef: milisecondsDiffToText[i].ref as Moments,
            }
        }
    }
    return {
        text: "Hace un momento",
        lastRef: "moment",
    }
}
