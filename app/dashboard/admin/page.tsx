
"use client";

import { useAdminDashboard } from "@/hooks/useDashboard";

import StatCard from "@/components/dashboard/StatCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RecentAppointments from "@/components/dashboard/RecentAppointments";

const AdminDashboard = () => {

    const { data, isLoading, isError, refetch } = useAdminDashboard();

    if (isLoading) {
        return <p className="text-slate-500">Loading admin dashboard...</p>;
    }

    if (isError || !data) {
        return (
            <div>
                <p className="mb-3 text-red-500">
                    Failed to load admin dashboard.
                </p>
                <button onClick={() => refetch()}>
                    Try again
                </button>
            </div>
        );
    }

    const stats = data.statistics;

    return (
        <div className="space-y-6">

            <DashboardHeader
                title="Admin Dashboard"
                description="Overview of your hospital management system."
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
                    title="Total Receptionists"
                    value={stats.totalReceptionists}
                />

                <StatCard
                    title="Total Appointments"
                    value={stats.totalAppointments}
                />

                <StatCard
                    title="Pending Doctors"
                    value={stats.pendingDoctors}
                    description="Waiting for approval"
                />

            </div>

            <RecentAppointments
                appointments={data.recentAppointments || []}
                role="admin"
            />

        </div>
    );
};

export default AdminDashboard;
