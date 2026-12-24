import api from ".";

import {
    IDoctorAvailability,
    ISetDoctorAvailability,
} from "@/types/doctorAvailability.types";

// DOCTOR: Get logged-in doctor's availability
export const getMyAvailability = async (): Promise<IDoctorAvailability> => {
    const response = await api.get("doctor-availability/me");

    return response.data.data;
};

// DOCTOR: Save logged-in doctor's availability
export const setDoctorAvailability = async (
    data: ISetDoctorAvailability
) => {
    const response = await api.post("doctor-availability", data);

    return response.data;
};

// PATIENT: Get a selected doctor's weekly schedule and date overrides
export const getDoctorAvailability = async (
    doctorID: string
): Promise<IDoctorAvailability> => {
    const response = await api.get(
        `doctor-availability/${doctorID}/availability`
    );

    return response.data.data;
};

// PATIENT: Get available time slots for a selected doctor on a selected date
export const getAvailableSlots = async (
    doctorID: string,
    date: string
): Promise<string[]> => {
    const response = await api.get(
        `doctor-availability/${doctorID}/slots`,
        {
            params: { date },
        }
    );

    return response.data.data;
};