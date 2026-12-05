
import { TLoginInput } from "@/types/auth.types";
import { AxiosError } from "axios";
import api from ".";

export const login = async (data: TLoginInput) => {
    try {
        const response = await api.post("auth/login", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }

        throw error;
    }
};
