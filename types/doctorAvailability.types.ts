
export interface ITimeSlot {
    startTime: string;
    endTime: string;
}

export interface IWeeklySchedule {
    dayOfWeek: number;
    isAvailable: boolean;
    slots: ITimeSlot[];
}

export interface IDateOverride {
    date: string;
    isAvailable: boolean;
    slots: ITimeSlot[];
}

export interface IDoctorAvailability {
    _id?: string;
    doctorID?: string;
    appointmentDuration: number;
    weeklySchedule: IWeeklySchedule[];
    dateOverrides: IDateOverride[];
}

export interface ISetDoctorAvailability {
    appointmentDuration: number;
    weeklySchedule: IWeeklySchedule[];
    dateOverrides: IDateOverride[];
}
