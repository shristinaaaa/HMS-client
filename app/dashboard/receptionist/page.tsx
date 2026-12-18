
"use client";

import { useReceptionistDashboard } from "@/hooks/useDashboard";

import StatCard from "@/components/dashboard/StatCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RecentAppointments from "@/components/dashboard/RecentAppointments";

const ReceptionistDashboard = () => {

    const {
        data,
        isLoading,
        isError,
        refetch
    } = useReceptionistDashboard();

    if (isLoading) {
        return <p className="text-slate-500">Loading receptionist dashboard...</p>;
    }

    if (isError || !data) {
        return (
            <div>
                <p className="text-red-500">
                    Failed to load receptionist dashboard.
                </p>
                <button onClick={() => refetch()}>Try again</button>
            </div>
        );
    }

    const stats = data.statistics;

    return (
        <div className="space-y-6">

            <DashboardHeader
                title="Receptionist Dashboard"
                description="Manage hospital appointments and patient records."
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                <StatCard
                    title="Total Patients"
                    value={stats.totalPatients}
                />

                <StatCard
                    title="Total Doctors"
                    value={stats.totalDoctors}
                />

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
                role="receptionist"
            />

        </div>
    );
};

export default ReceptionistDashboard;
