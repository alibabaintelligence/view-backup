import { ITimer } from "./Timer/Timer.interfaces"

export interface IParsedScheduleTimer {
    start: ITimer | null
    end: ITimer | null
}
export interface IScheduleTimer {
    start: string | null
    end: string | null
}

export type TScheduleDays =
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday"

export interface ISchedule {
    monday: IScheduleTimer
    tuesday: IScheduleTimer
    wednesday: IScheduleTimer
    thursday: IScheduleTimer
    friday: IScheduleTimer
    saturday: IScheduleTimer
    sunday: IScheduleTimer
}
export interface IParsedSchedule {
    monday: IParsedScheduleTimer
    tuesday: IParsedScheduleTimer
    wednesday: IParsedScheduleTimer
    thursday: IParsedScheduleTimer
    friday: IParsedScheduleTimer
    saturday: IParsedScheduleTimer
    sunday: IParsedScheduleTimer
}
