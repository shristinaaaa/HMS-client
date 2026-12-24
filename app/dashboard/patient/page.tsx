
"use client";

import { usePatientDashboard } from "@/hooks/useDashboard";

import StatCard from "@/components/dashboard/StatCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RecentAppointments from "@/components/dashboard/RecentAppointments";
import { useRouter } from "next/navigation";
import Button from "@/components/common/ui/buttons/button";


const PatientDashboard = () => {
    const router=useRouter();

    const { data, isLoading, isError, refetch } = usePatientDashboard();

    if (isLoading) {
        return <p className="text-slate-500">Loading patient dashboard...</p>;
    }

    if (isError || !data) {
        return (
            <div>
                <p className="text-red-500">Failed to load patient dashboard.</p>
                <button onClick={() => refetch()}>Try again</button>
            </div>
        );
    }

    const stats = data.statistics;

    return (
        <div className="space-y-6">

            <DashboardHeader
                title="Patient Dashboard"
                description="Manage your appointments and health information."
            />

            <div className="flex justify-end">
                <div className="w-auto">
                    <Button 
                        label="+ Book Appointment"
                        type="button"
                        disabled={false}
                        onClick={()=>
                            router.push("/dashboard/patient/book-appointment")
                        }
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <StatCard
                    title="Total Appointments"
                    value={stats.totalAppointments}
                />

                <StatCard
                    title="Upcoming Appointments"
                    value={stats.upcomingAppointments}
                />

            </div>

            <RecentAppointments
                appointments={data.recentAppointments || []}
                role="patient"
            />

        </div>
    );
};

export default PatientDashboard;
