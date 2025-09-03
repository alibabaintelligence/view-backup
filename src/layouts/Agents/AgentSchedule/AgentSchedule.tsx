import InfoIcon from "@/components/Icons/circle-info"
import { useContext, useEffect, useState } from "react"
import { AgentsContext } from "../Agents.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import Timer from "./Timer/Timer"
import { IParsedSchedule, ISchedule, TScheduleDays } from "./AgentSchedule.interfaces"
import Checker from "./Checker/Checker"
import Button from "@/components/Button/Button"
import { useAgentSchedule } from "./useAgentSchedule"

const AgentSchedule = () => {
    const {} = useContext(AgentsContext)

    const { currentBusiness } = useContext(WrapperContext)

    const [businessParsedSchedule, setBusinessParsedSchedule] = useState<IParsedSchedule | null>(
        null
    )

    const { isLoading, updateSchedule } = useAgentSchedule()

    const parseSchedule = (): void => {
        if (currentBusiness === null) {
            setBusinessParsedSchedule(null)
            return
        }

        try {
            let result: Partial<IParsedSchedule> = {}
            let parsed: ISchedule = JSON.parse(currentBusiness.schedule)

            if (typeof parsed === "string") {
                parsed = JSON.parse(parsed)
            }

            for (let i = 0; i < Object.keys(parsed).length; i++) {
                const k: string = Object.keys(parsed)[i]

                if (
                    k !== "monday" &&
                    k !== "tuesday" &&
                    k !== "wednesday" &&
                    k !== "thursday" &&
                    k !== "friday" &&
                    k !== "saturday" &&
                    k !== "sunday"
                )
                    continue

                const v = parsed[k]
                const start = v.start
                const end = v.end

                if (start === null || end === null) {
                    result[k] = {
                        start: null,
                        end: null,
                    }
                    continue
                }

                const hoursStart = start.split(":")[0]
                const minutesStart = start.split(":")[1]

                const hoursEnd = end.split(":")[0]
                const minutesEnd = end.split(":")[1]

                result[k] = {
                    start: {
                        hour: hoursStart,
                        minutes: minutesStart,
                    },
                    end: {
                        hour: hoursEnd,
                        minutes: minutesEnd,
                    },
                }
            }

            setBusinessParsedSchedule(result as IParsedSchedule)
            return
        } catch {
            setBusinessParsedSchedule(null)
            return
        }
    }

    const parseAllTimer = (): ISchedule | null => {
        if (businessParsedSchedule === null) return null

        return {
            friday: {
                end:
                    businessParsedSchedule.friday.end === null
                        ? null
                        : `${String(businessParsedSchedule.friday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.friday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.friday.start === null
                        ? null
                        : `${String(businessParsedSchedule.friday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.friday.start.minutes).padStart(2, "0")}`,
            },
            monday: {
                end:
                    businessParsedSchedule.monday.end === null
                        ? null
                        : `${String(businessParsedSchedule.monday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.monday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.monday.start === null
                        ? null
                        : `${String(businessParsedSchedule.monday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.monday.start.minutes).padStart(2, "0")}`,
            },
            sunday: {
                end:
                    businessParsedSchedule.sunday.end === null
                        ? null
                        : `${String(businessParsedSchedule.sunday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.sunday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.sunday.start === null
                        ? null
                        : `${String(businessParsedSchedule.sunday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.sunday.start.minutes).padStart(2, "0")}`,
            },
            tuesday: {
                end:
                    businessParsedSchedule.tuesday.end === null
                        ? null
                        : `${String(businessParsedSchedule.tuesday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.tuesday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.tuesday.start === null
                        ? null
                        : `${String(businessParsedSchedule.tuesday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.tuesday.start.minutes).padStart(2, "0")}`,
            },
            saturday: {
                end:
                    businessParsedSchedule.saturday.end === null
                        ? null
                        : `${String(businessParsedSchedule.saturday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.saturday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.saturday.start === null
                        ? null
                        : `${String(businessParsedSchedule.saturday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.saturday.start.minutes).padStart(2, "0")}`,
            },
            thursday: {
                end:
                    businessParsedSchedule.thursday.end === null
                        ? null
                        : `${String(businessParsedSchedule.thursday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.thursday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.thursday.start === null
                        ? null
                        : `${String(businessParsedSchedule.thursday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.thursday.start.minutes).padStart(2, "0")}`,
            },
            wednesday: {
                end:
                    businessParsedSchedule.wednesday.end === null
                        ? null
                        : `${String(businessParsedSchedule.wednesday.end.hour).padStart(2, "0")}:${String(businessParsedSchedule.wednesday.end.minutes).padStart(2, "0")}`,
                start:
                    businessParsedSchedule.wednesday.start === null
                        ? null
                        : `${String(businessParsedSchedule.wednesday.start.hour).padStart(2, "0")}:${String(businessParsedSchedule.wednesday.start.minutes).padStart(2, "0")}`,
            },
        }
    }

    const isDisabled = (): boolean => {
        if (currentBusiness === null) return true

        const parsedString = JSON.stringify(parseAllTimer())
        let parsed: ISchedule = JSON.parse(currentBusiness.schedule)

        if (typeof parsed === "string") {
            parsed = JSON.parse(parsed)
        }

        const currParsedString: string = JSON.stringify(parsed)

        return parsedString === currParsedString
    }

    const toggleDay = (day: TScheduleDays) => {
        setBusinessParsedSchedule((prev) => {
            if (prev === null) return null

            return {
                ...prev,
                [day]: {
                    start:
                        prev[day].start === null || prev[day].end === null
                            ? {
                                  hour: "09",
                                  minutes: "00",
                              }
                            : null,
                    end:
                        prev[day].start === null || prev[day].end === null
                            ? {
                                  hour: "17",
                                  minutes: "00",
                              }
                            : null,
                },
            }
        })
    }

    useEffect(parseSchedule, [currentBusiness])

    return (
        <div className="flex flex-col w-full gap-4">
            <h2 className="flex gap-2 items-center text-slate-400">
                <InfoIcon width="17.5" height="17.5" className="fill-slate-400" />
                Horarios de actividad
            </h2>
            <div className="flex flex-col gap-4">
                {businessParsedSchedule !== null && (
                    <>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("monday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.monday.start !== null &&
                                        businessParsedSchedule.monday.end !== null
                                    }
                                />
                                Lunes
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="monday"
                                foreignTime={businessParsedSchedule.monday}
                            />
                        </div>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("tuesday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.tuesday.start !== null &&
                                        businessParsedSchedule.tuesday.end !== null
                                    }
                                />
                                Martes
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="tuesday"
                                foreignTime={businessParsedSchedule.tuesday}
                            />
                        </div>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("wednesday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.wednesday.start !== null &&
                                        businessParsedSchedule.wednesday.end !== null
                                    }
                                />
                                Miércoles
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="wednesday"
                                foreignTime={businessParsedSchedule.wednesday}
                            />
                        </div>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("thursday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.thursday.start !== null &&
                                        businessParsedSchedule.thursday.end !== null
                                    }
                                />
                                Jueves
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="thursday"
                                foreignTime={businessParsedSchedule.thursday}
                            />
                        </div>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("friday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.friday.start !== null &&
                                        businessParsedSchedule.friday.end !== null
                                    }
                                />
                                Viernes
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="friday"
                                foreignTime={businessParsedSchedule.friday}
                            />
                        </div>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("saturday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.saturday.start !== null &&
                                        businessParsedSchedule.saturday.end !== null
                                    }
                                />
                                Sábado
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="saturday"
                                foreignTime={businessParsedSchedule.saturday}
                            />
                        </div>
                        <div className="flex items-center gap-4 h-[45px]">
                            <div className="text-slate-300 w-[100px] flex gap-2 items-center">
                                <Checker
                                    toggle={() => {
                                        toggleDay("sunday")
                                    }}
                                    is_selected={
                                        businessParsedSchedule.sunday.start !== null &&
                                        businessParsedSchedule.sunday.end !== null
                                    }
                                />
                                Domingo
                            </div>
                            <Timer
                                setBusinessParsedSchedule={setBusinessParsedSchedule}
                                businessParsedSchedule={businessParsedSchedule}
                                day="sunday"
                                foreignTime={businessParsedSchedule.sunday}
                            />
                        </div>
                    </>
                )}
                <Button
                    className="w-[170px] mt-4 h-[42px]"
                    isLoading={isLoading}
                    onClick={() => {
                        updateSchedule(JSON.stringify(parseAllTimer()))
                    }}
                    size="sm"
                    type="primary"
                    disabled={isDisabled()}
                >
                    Actualizar
                </Button>
            </div>
        </div>
    )
}

export default AgentSchedule
