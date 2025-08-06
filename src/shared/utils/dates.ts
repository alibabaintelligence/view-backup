export const MAP_KEY_DAY_NUMBER = new Map<
    number,
    {
        text: string
        index: number
    }
>()
MAP_KEY_DAY_NUMBER.set(1, {
    text: "Lunes",
    index: 1,
})
MAP_KEY_DAY_NUMBER.set(2, {
    text: "Martes",
    index: 2,
})
MAP_KEY_DAY_NUMBER.set(3, {
    text: "Miércoles",
    index: 3,
})
MAP_KEY_DAY_NUMBER.set(4, {
    text: "Jueves",
    index: 4,
})
MAP_KEY_DAY_NUMBER.set(5, {
    text: "Viernes",
    index: 5,
})
MAP_KEY_DAY_NUMBER.set(6, {
    text: "Sábado",
    index: 6,
})
MAP_KEY_DAY_NUMBER.set(0, {
    text: "Domingo",
    index: 0,
})

type Moments = "year" | "month" | "week" | "day" | "hour" | "minute" | "second" | "moment"

export const getNumberedDateFormat = (date: Date | number): string => {
    const dateFormat = new Date(date)

    const dd: string = String(dateFormat.getDate())
    const mm: string = String(dateFormat.getMonth() + 1)
    const yyyyDate: string = String(dateFormat.getFullYear())

    return dd + "/" + mm + "/" + yyyyDate
}

export function getInTextMostRelevantDateInChat(unParsedDate: Date): {
    text: string
    lastRef: Moments
} {
    const parsedDate: Date = new Date(unParsedDate)
    const currentDate: Date = new Date()

    const weekInMiliseconds: number = 1000 * 60 * 60 * 24 * 7
    const dayInMiliseconds: number = 1000 * 60 * 60 * 24

    const milisecondsDiffToText = [
        // week
        {
            miliseconds: weekInMiliseconds,
            getText: (_: number, pars: Date) => {
                return getNumberedDateFormat(pars)
            },
            ref: "week",
        },
        // day
        {
            miliseconds: dayInMiliseconds,
            getText: (m: number, _: Date) => {
                const rawNumber: number = Math.floor(m / dayInMiliseconds)
                if (rawNumber === 1) return "Ayer"
                const day: number = new Date().getDay() - rawNumber
                let realDay: number = 0
                if (day < 0) {
                    realDay = 7 + day
                } else {
                    realDay = day
                }
                const inText = MAP_KEY_DAY_NUMBER.get(realDay)
                if (inText === undefined) return ""
                return inText.text
            },
            ref: "day",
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
                text: milisecondsDiffToText[i].getText(diffInMiliseconds, parsedDate),
                lastRef: milisecondsDiffToText[i].ref as Moments,
            }
        }
    }
    return {
        text: "Hace un momento",
        lastRef: "moment",
    }
}
