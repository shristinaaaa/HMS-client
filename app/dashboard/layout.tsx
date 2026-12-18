
"use client";

import { ReactNode, useState } from "react";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

interface DashboardLayoutProps {
    children: ReactNode;
}

const DashboardLayout = ({
    children
}: DashboardLayoutProps) => {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
                <DashboardSidebar />
            </div>

            {/* Mobile Sidebar */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">

                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setSidebarOpen(false)}
                    />

                    <div className="relative h-full w-64">
                        <DashboardSidebar
                            onNavigate={() => setSidebarOpen(false)}
                        />
                    </div>

                </div>
            )}

            {/* Main Content */}
            <div className="min-w-0 flex-1">

                {/* Top Header */}
                <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">

                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="text-2xl text-slate-600 lg:hidden"
                        aria-label="Open sidebar"
                    >
                        ☰
                    </button>

                    <h2 className="font-semibold text-slate-700">
                        Hospital Management System
                    </h2>

                    <span className="text-sm text-teal-700">
                        HMS
                    </span>

                </header>

                {/* Dashboard Page */}
                <main className="p-5 md:p-8">
                    {children}
                </main>

            </div>

        </div>
    );
};

export default DashboardLayout;
