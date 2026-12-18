import { getAdminDashboard, getDoctorDashboard, getPatientDashboard, getReceptionistDashboard } from "@/api/dashboard.api";
import { useQuery } from "@tanstack/react-query";


export const useAdminDashboard=()=>{
    return useQuery({
        queryKey:["admin-dashboard"],
        queryFn:getAdminDashboard
    });
};

export const useDoctorDashboard=()=>{
    return useQuery({
        queryKey:["doctor-dashboard"],
        queryFn:getDoctorDashboard
    });
};

export const useReceptionistDashboard=()=>{
    return useQuery({
        queryKey:["receptionist-dashboard"],
        queryFn: getReceptionistDashboard
    });
};

export const usePatientDashboard = () => {
    return useQuery({
        queryKey: ["patient-dashboard"],
        queryFn: getPatientDashboard
    });
};