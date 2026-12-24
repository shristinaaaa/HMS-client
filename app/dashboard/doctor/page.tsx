
"use client";

import Link from "next/link";

import { useDoctorDashboard } from "@/hooks/useDashboard";
import StatCard from "@/components/dashboard/StatCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RecentAppointments from "@/components/dashboard/RecentAppointments";

const DoctorDashboard = () => {
    const { data, isLoading, isError, refetch } = useDoctorDashboard();

    if (isLoading) {
        return (
            <p className="text-slate-500">
                Loading doctor dashboard...
            </p>
        );
    }

    if (isError || !data) {
        return (
            <div>
                <p className="text-red-500">
                    Failed to load doctor dashboard.
                </p>

                <button
                    onClick={() => refetch()}
                    className="mt-3 rounded-lg bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
                >
                    Try again
                </button>
            </div>
        );
    }

    const stats = data.statistics;

    return (
        <div className="space-y-6">

            {/* Dashboard heading */}
            <DashboardHeader
                title="Doctor Dashboard"
                description="Manage your appointments and patients."
            />

            {/* Manage Availability */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                        Doctor Availability
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Set your weekly schedule and special dates so patients
                        can book appointments during your available hours.
                    </p>
                </div>

                <Link
                    href="/dashboard/doctor/availability"
                    className="inline-flex shrink-0 items-center justify-center rounded-lg bg-teal-700 px-5 py-3 font-medium text-white transition hover:bg-teal-800"
                >
                    Manage Availability
                </Link>
            </div>

            {/* Dashboard statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                <StatCard
                    title="Total Appointments"
                    value={stats.totalAppointments}
                />

                <StatCard
                    title="Today's Appointments"
                    value={stats.todayAppointments}
                />

                <StatCard
                    title="Upcoming Appointments"
                    value={stats.upcomingAppointments}
                />

            </div>

            {/* Recent appointments */}
            <RecentAppointments
                appointments={data.recentAppointments || []}
                role="doctor"
            />

        </div>
    );
};

export default DoctorDashboard;
