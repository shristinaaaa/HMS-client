
export interface DashboardStatistics {
    totalPatients?: number;
    totalDoctors?: number;
    totalReceptionists?: number;
    totalAppointments?: number;
    pendingDoctors?: number;
    todayAppointments?: number;
    upcomingAppointments?: number;
}

export interface DashboardAppointment {
    _id: string;
    appointment_date?: string;
    appointment_time?: string;
    status?: string;
    patientID?: {
        userId?: {
            full_name?: string;
            email?: string;
            phone?: string;
            profile_image?: string;
        };
    };
    doctorID?: {
        userId?: {
            full_name?: string;
            email?: string;
            phone?: string;
            profile_image?: string;
        };
        category?: {
            name?: string;
        };
    };
}

export interface DashboardData {
    statistics: DashboardStatistics;
    recentAppointments: DashboardAppointment[];
}
