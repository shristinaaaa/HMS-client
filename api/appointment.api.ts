import api from '.'

export interface TBookAppointment{
    doctorID:string;
    appointment_date:string;
    appointment_time:string;
    reason:string;
}

export interface TDoctorOption{
    _id:string;
    userId?:{
        full_name:string;
    };
    category?:{
        name:string;
    };
}

export const getApprovedDoctors=async () :Promise<TDoctorOption[]> =>{
    const response=await api.get("/doctors/approved");
    return response.data.data;
}

export const bookAppointment=async(data:TBookAppointment)=>{
    const response=await api.post("/appointment",data)
}