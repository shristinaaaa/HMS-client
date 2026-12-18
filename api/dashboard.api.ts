 import api from "."

 export const getDoctorDashboard=async()=>{
    const response=await api.get("dashboard/doctor");
    return response.data.data;
 };

 export const getPatientDashboard=async()=>{
    const response= await api.get("dashboard/patient");
    return response.data.data;
 };

 export const getReceptionistDashboard=async()=>{
    const response=await api.get("dashboard/receptionist");
    return response.data.data;
 };

 export const getAdminDashboard=async()=>{
    const response=await api.get("dashboard/admin");
    return response.data.data;
 };