import { CSSProperties, Dispatch, SetStateAction } from "react"
import { IParsedSchedule, IParsedScheduleTimer, TScheduleDays } from "../AgentSchedule.interfaces"
import InputTimer from "./InputTimer/InputTimer"
import Slider from "rc-slider"
import "rc-slider/assets/index.css"
import { ITimer } from "./Timer.interfaces"

export const MINUTES_STEP = 15
const TOTAL_DIVISIONS = (24 * 60) / MINUTES_STEP

const styleHandle: CSSProperties = {
    backgroundColor: "#355CAA",
    border: "1px solid #355CAA",
    opacity: "1",
}

interface Props {
    foreignTime: IParsedScheduleTimer
    day: TScheduleDays
    setBusinessParsedSchedule: Dispatch<SetStateAction<IParsedSchedule | null>>
    businessParsedSchedule: IParsedSchedule | null
}

const Timer = ({ foreignTime, day, setBusinessParsedSchedule, businessParsedSchedule }: Props) => {
    const convertTimerToPercentage = (timer: ITimer): number => {
        try {
            const hour: number = parseInt(timer.hour)
            const minutes: number = parseInt(timer.minutes)

            const totalMinutes = hour * 60 + minutes
            const ourStep = Math.ceil(totalMinutes / MINUTES_STEP)

            return Math.min((ourStep / TOTAL_DIVISIONS) * 100, 100)
        } catch {
            return 0
        }
    }

    const convertPercentageToTimer = (val: number[]) => {
        try {
            const start = val[0]
            const end = val[1]

            const startStep = Math.ceil((start / 100) * TOTAL_DIVISIONS)
            const endStep = Math.ceil((end / 100) * TOTAL_DIVISIONS)

            const startTotalMinutes = startStep * MINUTES_STEP
            const endTotalMinutes = endStep * MINUTES_STEP

            const startHours = Math.min(parseInt(Math.floor(startTotalMinutes / 60).toString()), 23)
            const startMinutes = parseInt((startTotalMinutes % 60).toString())

            const endHours =
                end === 100
                    ? 23
                    : Math.min(parseInt(Math.floor(endTotalMinutes / 60).toString()), 23)
            const endMinutes = end === 100 ? 59 : parseInt((endTotalMinutes % 60).toString())

            setBusinessParsedSchedule((prev) => {
                if (prev === null) return null

                return {
                    ...prev,
                    [day]: {
                        start: {
                            hour: String(startHours).padStart(2, "0"),
                            minutes: String(startMinutes).padStart(2, "0"),
                        },
                        end: {
                            hour: String(endHours).padStart(2, "0"),
                            minutes: String(endMinutes).padStart(2, "0"),
                        },
                    },
                }
            })
        } catch {
            return 0
        }
    }

    if (foreignTime.start === null || foreignTime.end === null)
        return <div className="flex gap-4 w-full items-center"></div>

    return (
        <div className="flex gap-4 w-full items-center">
            <div className="flex gap-2 items-center">
                <InputTimer
                    timer="start"
                    businessParsedSchedule={businessParsedSchedule}
                    kind="hour"
                    foreignTime={foreignTime.start}
                    setBusinessParsedSchedule={setBusinessParsedSchedule}
                    day={day}
                />
                <div>:</div>
                <InputTimer
                    timer="start"
                    businessParsedSchedule={businessParsedSchedule}
                    kind="minutes"
                    foreignTime={foreignTime.start}
                    setBusinessParsedSchedule={setBusinessParsedSchedule}
                    day={day}
                />
            </div>
            <div className="w-[300px]">
                <Slider
                    range
                    allowCross={true}
                    pushable={5}
                    value={[
                        convertTimerToPercentage(foreignTime.start),
                        convertTimerToPercentage(foreignTime.end),
                    ]}
                    trackStyle={[{ backgroundColor: "#355CAA" }]}
                    handleStyle={[styleHandle, styleHandle]}
                    railStyle={{ backgroundColor: "#D9E2FF" }}
                    onChange={(val: number | number[]) => {
                        if (Array.isArray(val)) {
                            convertPercentageToTimer(val)
                        }
                    }}
                />
            </div>
            <div className="flex gap-2 items-center">
                <InputTimer
                    timer="end"
                    businessParsedSchedule={businessParsedSchedule}
                    kind="hour"
                    foreignTime={foreignTime.end}
                    setBusinessParsedSchedule={setBusinessParsedSchedule}
                    day={day}
                />
                <div>:</div>
                <InputTimer
                    timer="end"
                    businessParsedSchedule={businessParsedSchedule}
                    kind="minutes"
                    foreignTime={foreignTime.end}
                    setBusinessParsedSchedule={setBusinessParsedSchedule}
                    day={day}
                />
            </div>
        </div>
    )
}

export default Timer
