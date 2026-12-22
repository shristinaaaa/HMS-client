
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    LuLayoutDashboard,
    LuStethoscope,
    LuUsers,
    LuUserRound,
    LuCalendarDays,
    LuCalendarPlus,
    LuClipboardList,
    LuClock,
} from "react-icons/lu";

interface DashboardSidebarProps {
    onNavigate?: () => void;
}

const navigation = {
    admin: [
        {
            label: "Dashboard",
            href: "/dashboard/admin",
            icon: LuLayoutDashboard,
        },
        {
            label: "Doctors",
            href: "/dashboard/admin/doctors",
            icon: LuStethoscope,
        },
        {
            label: "Patients",
            href: "/dashboard/admin/patients",
            icon: LuUserRound,
        },
        {
            label: "Receptionists",
            href: "/dashboard/admin/receptionists",
            icon: LuUsers,
        },
        {
            label: "Appointments",
            href: "/dashboard/admin/appointments",
            icon: LuCalendarDays,
        },
    ],

    doctor: [
        {
            label: "Dashboard",
            href: "/dashboard/doctor",
            icon: LuLayoutDashboard,
        },
        {
            label: "My Appointments",
            href: "/dashboard/doctor/appointments",
            icon: LuCalendarDays,
        },
        {
            label: "My Patients",
            href: "/dashboard/doctor/patients",
            icon: LuUserRound,
        },
        {
            label: "My Schedule",
            href: "/dashboard/doctor/schedule",
            icon: LuClock,
        },
    ],

    patient: [
        {
            label: "Dashboard",
            href: "/dashboard/patient",
            icon: LuLayoutDashboard,
        },
        {
            label: "Book Appointment",
            href: "/dashboard/patient/book-appointment",
            icon: LuCalendarPlus,
        },
        {
            label: "My Appointments",
            href: "/dashboard/patient/appointments",
            icon: LuCalendarDays,
        },
        {
            label: "Prescriptions",
            href: "/dashboard/patient/prescriptions",
            icon: LuClipboardList,
        },
    ],

    receptionist: [
        {
            label: "Dashboard",
            href: "/dashboard/receptionist",
            icon: LuLayoutDashboard,
        },
        {
            label: "Appointments",
            href: "/dashboard/receptionist/appointments",
            icon: LuCalendarDays,
        },
        {
            label: "Patients",
            href: "/dashboard/receptionist/patients",
            icon: LuUserRound,
        },
        {
            label: "Doctors",
            href: "/dashboard/receptionist/doctors",
            icon: LuStethoscope,
        },
    ],
};

const DashboardSidebar = ({
    onNavigate,
}: DashboardSidebarProps) => {

    const pathname = usePathname();

    // Identify the current user's role from the URL
    const role = pathname.split("/")[2] as keyof typeof navigation; //split creates empty string in index 0  

    // Get navigation items according to the role
    const menuItems = navigation[role] || [];

    return (
        <aside className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-white">

            {/* Logo */}
            <div className="border-b border-slate-100 px-6 py-6">
                <h1 className="text-2xl font-bold text-teal-700">
                    HMS
                </h1>

                <p className="text-xs text-slate-400">
                    Hospital Management System
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 px-4 py-6">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Main Menu
                </p>

                {menuItems.map((item) => {

                    const isActive = pathname === item.href;

                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onNavigate}
                            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                                isActive
                                    ? "bg-teal-50 text-teal-700"
                                    : "text-slate-600 hover:bg-slate-50"
                            }`}
                        >
                            {/* Navigation Icon */}
                            <Icon className="h-5 w-5 shrink-0" />

                            {/* Navigation Label */}
                            {item.label}

                        </Link>
                    );
                })}

            </nav>

            {/* Footer */}
            <div className="border-t border-slate-100 p-4">
                <p className="text-xs text-slate-400">
                    HMS Dashboard
                </p>
            </div>

        </aside>
    );
};

export default DashboardSidebar;
