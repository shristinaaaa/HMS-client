
import {
    useMutation,
    useQuery,
    useQueryClient
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
    getApprovedDoctors,
    bookAppointment,
    TBookAppointment
} from "@/api/appointment.api";


// FETCH APPROVED DOCTORS

export const useApprovedDoctors = () => {

    return useQuery({
        queryKey: ["approved-doctors"],
        queryFn: getApprovedDoctors,
    });
};


// BOOK APPOINTMENT

export const useBookAppointment = () => {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (data: TBookAppointment) => bookAppointment(data),

        onSuccess: () => {

            toast.success("Appointment booked successfully!");

            queryClient.invalidateQueries({
                queryKey: ["patient-dashboard"],
            });

            queryClient.invalidateQueries({
                queryKey: ["patient-appointments"],
            });
        },

        onError: (error: any) => {

            toast.error(
                error?.response?.data?.message ||
                "Failed to book appointment."
            );
        },
    });
};
