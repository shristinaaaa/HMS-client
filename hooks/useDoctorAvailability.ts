import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
    getMyAvailability,
    setDoctorAvailability,
    getDoctorAvailability,
    getAvailableSlots,
} from "@/api/doctorAvailability.api";

import { ISetDoctorAvailability } from "@/types/doctorAvailability.types";

// DOCTOR: Get logged-in doctor's availability
export const useMyAvailability = () => {
    return useQuery({
        queryKey: ["doctor-availability"],
        queryFn: getMyAvailability,
    });
};

// DOCTOR: Save logged-in doctor's availability
export const useSaveAvailability = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ISetDoctorAvailability) =>
            setDoctorAvailability(data),

        onSuccess: () => {
            toast.success("Availability saved successfully!");

            queryClient.invalidateQueries({
                queryKey: ["doctor-availability"],
            });
        },

        onError: () => {
            toast.error("Failed to save availability.");
        },
    });
};

// PATIENT: Get selected doctor's availability
export const useDoctorAvailability = (doctorID: string) => {
    return useQuery({
        queryKey: ["doctor-availability", doctorID],
        queryFn: () => getDoctorAvailability(doctorID),
        enabled: Boolean(doctorID),
    });
};

// PATIENT: Get available slots for selected doctor and date
export const useAvailableSlots = (
    doctorID: string,
    date: string
) => {
    return useQuery({
        queryKey: ["available-slots", doctorID, date],
        queryFn: () => getAvailableSlots(doctorID, date),
        enabled: Boolean(doctorID && date),
    });
};