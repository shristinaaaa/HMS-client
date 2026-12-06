
import { TLoginInput, TRegisterInput } from "@/types/auth.types";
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

// Register API
export const register = async (data: FormData) => {
    try {
        const response = await api.post("auth/register", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }

        throw error;
    }
};
