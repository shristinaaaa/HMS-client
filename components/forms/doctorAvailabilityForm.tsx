
"use client";

import { useEffect, useState } from "react";

import { useMyAvailability, useSaveAvailability } from "@/hooks/useDoctorAvailability";

import {
    IWeeklySchedule,
    IDateOverride,
    ISetDoctorAvailability,
} from "@/types/doctorAvailability.types";

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

const createDefaultSchedule = (): IWeeklySchedule[] =>
    days.map((_, index) => ({
        dayOfWeek: index,
        isAvailable: false,
        slots: [],
    }));

const AvailabilityForm = () => {

    const { data, isLoading } = useMyAvailability();

    const saveAvailability = useSaveAvailability();

    const [weeklySchedule, setWeeklySchedule] =
        useState<IWeeklySchedule[]>(createDefaultSchedule);

    const [dateOverrides, setDateOverrides] =
        useState<IDateOverride[]>([]);

    const [appointmentDuration, setAppointmentDuration] =
        useState(30);

    const [specialDate, setSpecialDate] = useState("");

    // Load previously saved availability.
    useEffect(() => {
        if (data) {
            setWeeklySchedule(
                data.weeklySchedule?.length
                    ? data.weeklySchedule
                    : createDefaultSchedule()
            );

            setDateOverrides(data.dateOverrides || []);

            setAppointmentDuration(
                data.appointmentDuration || 30
            );
        }
    }, [data]);

    // Update whether a particular day is available.
    const toggleDay = (dayIndex: number) => {
        setWeeklySchedule((previous) =>
            previous.map((day) =>
                day.dayOfWeek === dayIndex
                    ? {
                        ...day,
                        isAvailable: !day.isAvailable,
                        slots: day.isAvailable ? [] : [
                            { startTime: "09:00", endTime: "17:00" }
                        ],
                    }
                    : day
            )
        );
    };

    // Update a day's working hours.
    const updateTime = (
        dayIndex: number,
        field: "startTime" | "endTime",
        value: string
    ) => {
        setWeeklySchedule((previous) =>
            previous.map((day) =>
                day.dayOfWeek === dayIndex
                    ? {
                        ...day,
                        slots: day.slots.map((slot, index) =>
                            index === 0
                                ? { ...slot, [field]: value }
                                : slot
                        ),
                    }
                    : day
            )
        );
    };

    // Add a special date.
    const addSpecialDate = () => {

        if (!specialDate) {
            return;
        }

        if (dateOverrides.some((item) => item.date === specialDate)) {
            return;
        }

        setDateOverrides((previous) => [
            ...previous,
            {
                date: specialDate,
                isAvailable: false,
                slots: [],
            },
        ]);

        setSpecialDate("");
    };

    // Change special date availability.
    const toggleSpecialDate = (date: string) => {
        setDateOverrides((previous) =>
            previous.map((item) =>
                item.date === date
                    ? {
                        ...item,
                        isAvailable: !item.isAvailable,
                        slots: item.isAvailable
                            ? []
                            : [{ startTime: "09:00", endTime: "17:00" }],
                    }
                    : item
            )
        );
    };

    // Update special date working hours.
    const updateSpecialDateTime = (
        date: string,
        field: "startTime" | "endTime",
        value: string
    ) => {
        setDateOverrides((previous) =>
            previous.map((item) =>
                item.date === date
                    ? {
                        ...item,
                        slots: item.slots.map((slot, index) =>
                            index === 0
                                ? { ...slot, [field]: value }
                                : slot
                        ),
                    }
                    : item
            )
        );
    };

    const removeSpecialDate = (date: string) => {
        setDateOverrides((previous) =>
            previous.filter((item) => item.date !== date)
        );
    };

    const handleSubmit = () => {

        const payload: ISetDoctorAvailability = {
            appointmentDuration,
            weeklySchedule,
            dateOverrides,
        };

        saveAvailability.mutate(payload);
    };

    if (isLoading) {
        return <p className="text-slate-500">Loading availability...</p>;
    }

    return (
        <div className="space-y-6">

            <div>
                <h2 className="text-lg font-semibold text-slate-800">
                    Weekly Availability
                </h2>

                <p className="text-sm text-slate-500">
                    Set your regular working days and hours.
                </p>
            </div>

            {/* Appointment duration */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">

                <label className="mb-2 block font-medium text-slate-700">
                    Appointment Duration
                </label>

                <select
                    value={appointmentDuration}
                    onChange={(e) =>
                        setAppointmentDuration(Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                >
                    <option value={15}>15 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={45}>45 minutes</option>
                    <option value={60}>60 minutes</option>
                </select>

            </div>

            {/* Weekly schedule */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">

                {weeklySchedule.map((day) => (

                    <div
                        key={day.dayOfWeek}
                        className="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 md:grid-cols-[130px_100px_1fr] md:items-center"
                    >

                        <span className="font-medium text-slate-700">
                            {days[day.dayOfWeek]}
                        </span>

                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={day.isAvailable}
                                onChange={() => toggleDay(day.dayOfWeek)}
                                className="h-4 w-4 accent-teal-700"
                            />

                            Available
                        </label>

                        {day.isAvailable && day.slots[0] && (

                            <div className="flex items-center gap-2">

                                <input
                                    type="time"
                                    value={day.slots[0].startTime}
                                    onChange={(e) =>
                                        updateTime(
                                            day.dayOfWeek,
                                            "startTime",
                                            e.target.value
                                        )
                                    }
                                    className="min-w-0 rounded-lg border border-slate-300 p-2"
                                />

                                <span>to</span>

                                <input
                                    type="time"
                                    value={day.slots[0].endTime}
                                    onChange={(e) =>
                                        updateTime(
                                            day.dayOfWeek,
                                            "endTime",
                                            e.target.value
                                        )
                                    }
                                    className="min-w-0 rounded-lg border border-slate-300 p-2"
                                />

                            </div>
                        )}

                    </div>
                ))}

            </div>

            {/* Specific date availability */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">

                <div>
                    <h2 className="font-semibold text-slate-800">
                        Specific Date Availability
                    </h2>

                    <p className="text-sm text-slate-500">
                        Add holidays or special working dates.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">

                    <input
                        type="date"
                        min={new Date().toLocaleDateString("en-CA")}
                        value={specialDate}
                        onChange={(e) => setSpecialDate(e.target.value)}
                        className="rounded-lg border border-slate-300 px-4 py-2"
                    />

                    <button
                        type="button"
                        onClick={addSpecialDate}
                        className="rounded-lg bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
                    >
                        Add Date
                    </button>

                </div>

                {dateOverrides.map((item) => (

                    <div
                        key={item.date}
                        className="space-y-3 rounded-lg border border-slate-200 p-4"
                    >

                        <div className="flex flex-wrap items-center justify-between gap-3">

                            <span className="font-medium text-slate-700">
                                {item.date}
                            </span>

                            <div className="flex items-center gap-3">

                                <label className="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={item.isAvailable}
                                        onChange={() =>
                                            toggleSpecialDate(item.date)
                                        }
                                        className="accent-teal-700"
                                    />

                                    Available
                                </label>

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeSpecialDate(item.date)
                                    }
                                    className="text-sm text-red-500"
                                >
                                    Remove
                                </button>

                            </div>
                        </div>

                        {item.isAvailable && item.slots[0] && (

                            <div className="flex flex-wrap items-center gap-2">

                                <input
                                    type="time"
                                    value={item.slots[0].startTime}
                                    onChange={(e) =>
                                        updateSpecialDateTime(
                                            item.date,
                                            "startTime",
                                            e.target.value
                                        )
                                    }
                                    className="rounded-lg border border-slate-300 p-2"
                                />

                                <span>to</span>

                                <input
                                    type="time"
                                    value={item.slots[0].endTime}
                                    onChange={(e) =>
                                        updateSpecialDateTime(
                                            item.date,
                                            "endTime",
                                            e.target.value
                                        )
                                    }
                                    className="rounded-lg border border-slate-300 p-2"
                                />

                            </div>
                        )}

                    </div>
                ))}

            </div>

            {/* Save */}
            <button
                type="button"
                onClick={handleSubmit}
                disabled={saveAvailability.isPending}
                className="w-full rounded-lg bg-teal-700 px-5 py-3 font-medium text-white hover:bg-teal-800 disabled:opacity-60"
            >
                {saveAvailability.isPending
                    ? "Saving..."
                    : "Save Availability"}
            </button>

        </div>
    );
};

export default AvailabilityForm;
