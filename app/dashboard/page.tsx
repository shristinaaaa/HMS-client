"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Role } from "@/types/enum.types";
import { getProfile } from "@/api/auth.api";

const DashboardPage = () => {

    const router = useRouter();

    useEffect(() => {

        const redirectUser = async () => {
            try {
                const response = await getProfile();

                const user = response.data;

                switch (user.role) {

                    case Role.ADMIN:
                        router.replace("/dashboard/admin");
                        break;

                    case Role.DOCTOR:
                        router.replace("/dashboard/doctor");
                        break;

                    case Role.PATIENT:
                        router.replace("/dashboard/patient");
                        break;

                    case Role.RECEPTIONIST:
                        router.replace("/dashboard/receptionist");
                        break;

                    default:
                        router.replace("/login");
                }

            } catch (error) {
                router.replace("/login");
            }
        };

        redirectUser();

    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50">

            <p className="text-sm text-slate-500">
                Redirecting to your dashboard...
            </p>

        </div>
    );
};

export default DashboardPage;