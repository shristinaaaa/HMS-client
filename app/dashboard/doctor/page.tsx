
"use client";

import { useDoctorDashboard } from "@/hooks/useDashboard";

import StatCard from "@/components/dashboard/StatCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RecentAppointments from "@/components/dashboard/RecentAppointments";

const DoctorDashboard = () => {

    const { data, isLoading, isError, refetch } = useDoctorDashboard();

    if (isLoading) {
        return <p className="text-slate-500">Loading doctor dashboard...</p>;
    }

    if (isError || !data) {
        return (
            <div>
                <p className="text-red-500">Failed to load doctor dashboard.</p>
                <button onClick={() => refetch()}>Try again</button>
            </div>
        );
    }

    const stats = data.statistics;

    return (
        <div className="space-y-6">

            <DashboardHeader
                title="Doctor Dashboard"
                description="Manage your appointments and patients."
            />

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

            <RecentAppointments
                appointments={data.recentAppointments || []}
                role="doctor"
            />

        </div>
    );
};

export default DoctorDashboard;
