"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

import {
    useApprovedDoctors,
    useBookAppointment,
} from "@/hooks/useAppointment";

import {
    useDoctorAvailability,
    useAvailableSlots,
} from "@/hooks/useDoctorAvailability";

import { TBookAppointment } from "@/api/appointment.api";

// Get today's date in YYYY-MM-DD format
const getToday = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const BookAppointmentPage = () => {
    // Fetch approved doctors
    const {
        data: doctors,
        isLoading: doctorsLoading,
        isError: doctorsError,
    } = useApprovedDoctors();

    // Mutation for booking an appointment
    const bookAppointment = useBookAppointment();

    // React Hook Form
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<TBookAppointment>({
        defaultValues: {
            doctorID: "",
            appointment_date: "",
            appointment_time: "",
            reason: "",
        },
    });

    // Watch selected doctor and date
    const selectedDoctor = watch("doctorID");
    const selectedDate = watch("appointment_date");

    // Fetch selected doctor's availability
    const {
        data: availability,
        isLoading: availabilityLoading,
        isError: availabilityError,
    } = useDoctorAvailability(selectedDoctor);

    // Check whether the selected date is available
    const dateIsAvailable = (() => {
        if (!selectedDoctor || !selectedDate || !availability) {
            return false;
        }

        // First, check whether a specific date override exists
        const override = availability.dateOverrides.find(
            (item) => item.date === selectedDate
        );

        // Date override takes priority over weekly schedule
        if (override) {
            return override.isAvailable && override.slots.length > 0;
        }

        // If there is no override, check the weekly schedule
        const [year, month, day] = selectedDate.split("-").map(Number);

        const dayOfWeek = new Date(
            year,
            month - 1,
            day
        ).getDay();

        const weeklyDay = availability.weeklySchedule.find(
            (item) => item.dayOfWeek === dayOfWeek
        );

        return Boolean(
            weeklyDay?.isAvailable && weeklyDay.slots.length > 0
        );
    })();

    // Fetch actual available time slots from backend
    const {
        data: availableSlots,
        isLoading: slotsLoading,
        isError: slotsError,
    } = useAvailableSlots(
        selectedDoctor,
        dateIsAvailable ? selectedDate : ""
    );

    // Clear date and time when doctor changes
    useEffect(() => {
        setValue("appointment_date", "");
        setValue("appointment_time", "");
    }, [selectedDoctor, setValue]);

    // Clear selected time when date changes
    useEffect(() => {
        setValue("appointment_time", "");
    }, [selectedDate, setValue]);

    // Submit appointment
    const onSubmit = (data: TBookAppointment) => {
        if (!dateIsAvailable) {
            return;
        }

        if (!availableSlots?.includes(data.appointment_time)) {
            return;
        }

        bookAppointment.mutate(data);
    };

    // Loading doctors
    if (doctorsLoading) {
        return (
            <p className="text-slate-500">
                Loading doctors...
            </p>
        );
    }

    // Error loading doctors
    if (doctorsError) {
        return (
            <p className="text-red-500">
                Failed to load doctors. Please try again.
            </p>
        );
    }

    return (
        <div className="mx-auto max-w-3xl space-y-6">

            {/* Page heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Book an Appointment
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Select a doctor, choose an available date and time,
                    and provide the reason for your visit.
                </p>
            </div>

            {/* Booking form */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >

                {/* Doctor selection */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Select Doctor
                    </label>

                    <select
                        {...register("doctorID", {
                            required: "Please select a doctor",
                        })}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600"
                    >
                        <option value="">
                            Choose a doctor
                        </option>

                        {doctors?.map((doctor) => (
                            <option
                                key={doctor._id}
                                value={doctor._id}
                            >
                                {doctor.userId?.full_name || "Doctor"}
                                {doctor.category?.name
                                    ? ` - ${doctor.category.name}`
                                    : ""}
                            </option>
                        ))}
                    </select>

                    {errors.doctorID && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.doctorID.message}
                        </p>
                    )}
                </div>

                {/* Appointment date */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Appointment Date
                    </label>

                    <input
                        type="date"
                        min={getToday()}
                        disabled={
                            !selectedDoctor ||
                            availabilityLoading ||
                            availabilityError
                        }
                        {...register("appointment_date", {
                            required: "Please select an appointment date",
                        })}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 disabled:bg-slate-100"
                    />

                    {availabilityLoading && (
                        <p className="mt-1 text-sm text-slate-500">
                            Loading doctor's availability...
                        </p>
                    )}

                    {availabilityError && (
                        <p className="mt-1 text-sm text-red-500">
                            Could not load this doctor's availability.
                        </p>
                    )}

                    {selectedDate &&
                        availability &&
                        !dateIsAvailable && (
                            <p className="mt-1 text-sm text-red-500">
                                This doctor is not available on the selected
                                date. Please choose another date.
                            </p>
                        )}

                    {errors.appointment_date && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.appointment_date.message}
                        </p>
                    )}
                </div>

                {/* Appointment time */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Appointment Time
                    </label>

                    <select
                        {...register("appointment_time", {
                            required: "Please select an appointment time",
                        })}
                        disabled={
                            !dateIsAvailable ||
                            slotsLoading ||
                            slotsError
                        }
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 disabled:bg-slate-100"
                    >
                        <option value="">
                            {!selectedDate
                                ? "Select a date first"
                                : !dateIsAvailable
                                    ? "Doctor is unavailable on this date"
                                    : slotsLoading
                                        ? "Loading available slots..."
                                        : "Choose a time"}
                        </option>

                        {availableSlots?.map((time) => (
                            <option
                                key={time}
                                value={time}
                            >
                                {time}
                            </option>
                        ))}
                    </select>

                    {slotsLoading && (
                        <p className="mt-1 text-sm text-slate-500">
                            Loading available time slots...
                        </p>
                    )}

                    {slotsError && (
                        <p className="mt-1 text-sm text-red-500">
                            Failed to load available time slots.
                        </p>
                    )}

                    {dateIsAvailable &&
                        !slotsLoading &&
                        !slotsError &&
                        availableSlots?.length === 0 && (
                            <p className="mt-1 text-sm text-red-500">
                                No available time slots for this date.
                            </p>
                        )}

                    {errors.appointment_time && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.appointment_time.message}
                        </p>
                    )}
                </div>

                {/* Reason for visit */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Reason for Visit
                    </label>

                    <textarea
                        rows={4}
                        placeholder="Describe why you want to visit the doctor..."
                        {...register("reason", {
                            required: "Please provide a reason for your visit",
                        })}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600"
                    />

                    {errors.reason && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.reason.message}
                        </p>
                    )}
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    disabled={
                        bookAppointment.isPending ||
                        !dateIsAvailable ||
                        !availableSlots?.length
                    }
                    className="w-full rounded-lg bg-teal-700 px-5 py-3 font-medium text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {bookAppointment.isPending
                        ? "Booking..."
                        : "Book Appointment"}
                </button>

            </form>
        </div>
    );
};

export default BookAppointmentPage;