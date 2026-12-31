
import api from ".";

export interface IDoctorCategory {
    _id: string;
    name: string;
    description: string;
    image: {
        path: string;
        public_id: string;
    };
    createdAt?: string;
    updatedAt?: string;
}

export const getAllDoctorCategories = async (): Promise<IDoctorCategory[]> => {
    const response = await api.get("/doctor-categories", {
        params: {
            page: 1,
            limit: 100,
        },
    });

    return response.data.data.categories;
};
