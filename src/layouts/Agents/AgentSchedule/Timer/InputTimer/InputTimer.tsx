import styles from "./InputTimer.module.css"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { ITimer } from "../Timer.interfaces"
import { integerValidChars } from "@/utils/prices"
import { IParsedSchedule, TScheduleDays } from "../../AgentSchedule.interfaces"
import { MINUTES_STEP } from "../Timer"

interface Props {
    foreignTime: ITimer
    kind: "hour" | "minutes"
    timer: "start" | "end"
    businessParsedSchedule: IParsedSchedule | null
    setBusinessParsedSchedule: Dispatch<SetStateAction<IParsedSchedule | null>>
    day: TScheduleDays
}

const InputTimer = ({
    foreignTime,
    kind,
    businessParsedSchedule,
    setBusinessParsedSchedule,
    day,
    timer,
}: Props) => {
    const [localTime, setLocalTime] = useState<ITimer>(foreignTime)

    useEffect(() => {
        setLocalTime(foreignTime)
        // eslint-disable-next-line
    }, [businessParsedSchedule])

    const convertTimerToMinutes = (timer: ITimer | null): number => {
        try {
            if (timer === null) return 0

            const hour: number = parseInt(timer.hour)
            const minutes: number = parseInt(timer.minutes)

            const totalMinutes = hour * 60 + minutes

            return totalMinutes
        } catch {
            return 0
        }
    }

    const doForeignUpdate = (): void => {
        if (kind === "hour" && timer === "start") {
            setBusinessParsedSchedule((prev) => {
                if (prev === null) return null

                const comparable = prev[day].end?.hour
                const valueOtherComparable = prev[day].end?.minutes

                let value = parseInt(localTime.hour)
                let valueOther = parseInt(prev[day].start?.minutes || "0")

                if (
                    comparable === null ||
                    comparable === undefined ||
                    valueOtherComparable === null ||
                    valueOtherComparable === undefined
                )
                    return null

                if (convertTimerToMinutes(prev[day].end) < convertTimerToMinutes(prev[day].start)) {
                    value = parseInt(comparable)
                    valueOther = Math.max(parseInt(valueOtherComparable) - MINUTES_STEP * 4, 0)
                }

                return {
                    ...prev,
                    [day]: {
                        ...prev[day],
                        start: {
                            minutes: String(valueOther).padStart(2, "0"),

                            // update
                            hour: String(value).padStart(2, "0"),
                        },
                    },
                }
            })
        }
        if (kind === "hour" && timer === "end") {
            setBusinessParsedSchedule((prev) => {
                if (prev === null) return null

                const comparable = prev[day].start?.hour
                const valueOtherComparable = prev[day].start?.minutes

                let value = parseInt(localTime.hour)
                let valueOther = parseInt(prev[day].end?.minutes || "0")

                if (
                    comparable === null ||
                    comparable === undefined ||
                    valueOtherComparable === null ||
                    valueOtherComparable === undefined
                )
                    return null

                if (convertTimerToMinutes(prev[day].end) < convertTimerToMinutes(prev[day].start)) {
                    value = parseInt(comparable)
                    valueOther = Math.max(parseInt(valueOtherComparable) - MINUTES_STEP * 4, 0)
                }

                return {
                    ...prev,
                    [day]: {
                        ...prev[day],
                        end: {
                            minutes: String(valueOther).padStart(2, "0"),

                            // update
                            hour: String(value).padStart(2, "0"),
                        },
                    },
                }
            })
        }
        if (kind === "minutes" && timer === "start") {
            setBusinessParsedSchedule((prev) => {
                if (prev === null) return null

                const comparable = prev[day].end?.minutes
                const valueOtherComparable = prev[day].end?.hour

                let value = parseInt(localTime.minutes)
                let valueOther = parseInt(prev[day].start?.hour || "0")

                if (
                    comparable === null ||
                    comparable === undefined ||
                    valueOtherComparable === null ||
                    valueOtherComparable === undefined
                )
                    return null

                if (convertTimerToMinutes(prev[day].end) < convertTimerToMinutes(prev[day].start)) {
                    value = Math.max(parseInt(comparable) - MINUTES_STEP * 4, 0)
                    valueOther = parseInt(valueOtherComparable)
                }

                return {
                    ...prev,
                    [day]: {
                        ...prev[day],
                        start: {
                            hour: String(valueOther).padStart(2, "0"),

                            // update
                            minutes: String(value).padStart(2, "0"),
                        },
                    },
                }
            })
        }
        if (kind === "minutes" && timer === "end") {
            setBusinessParsedSchedule((prev) => {
                if (prev === null) return null

                const comparable = prev[day].start?.minutes
                const valueOtherComparable = prev[day].start?.hour

                let value = parseInt(localTime.minutes)
                let valueOther = parseInt(prev[day].end?.hour || "0")

                if (
                    comparable === null ||
                    comparable === undefined ||
                    valueOtherComparable === null ||
                    valueOtherComparable === undefined
                )
                    return null

                if (convertTimerToMinutes(prev[day].end) < convertTimerToMinutes(prev[day].start)) {
                    value = Math.max(parseInt(comparable) - MINUTES_STEP * 4, 0)
                    valueOther = parseInt(valueOtherComparable)
                }

                return {
                    ...prev,
                    [day]: {
                        ...prev[day],
                        end: {
                            hour: String(valueOther).padStart(2, "0"),

                            // update
                            minutes: String(value).padStart(2, "0"),
                        },
                    },
                }
            })
        }
    }

    return (
        <>
            <input
                tabIndex={-1}
                onBlur={doForeignUpdate}
                className={styles.input_timer}
                type="text"
                name="timer"
                value={kind === "hour" ? localTime.hour : localTime.minutes}
                onChange={(e) => {
                    const t = e.target.value

                    for (let i = 0; i < t.length; i++) {
                        if (!integerValidChars.includes(t[i])) return
                    }

                    if (kind === "hour") {
                        if (parseInt(t) < 0 || parseInt(t) > 23) return
                        setLocalTime((prev) => {
                            return {
                                ...prev,
                                hour: t,
                            }
                        })
                    } else {
                        if (parseInt(t) < 0 || parseInt(t) > 59) return
                        setLocalTime((prev) => {
                            return {
                                ...prev,
                                minutes: t,
                            }
                        })
                    }
                }}
            />
        </>
    )
}

export default InputTimer
