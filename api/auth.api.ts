
import {
    TEditProfileInput,
    TForgotPasswordInput,
    TLoginInput,
    TRegisterInput,
    TRequestEmailChangeInput,
    TResetPasswordInput,
    TVerifyEmailChangeInput
} from "@/types/auth.types";

import api from ".";
import { AxiosError } from "axios";

// LOGIN
export const login = async (data: TLoginInput) => {
    try {
        const response = await api.post("/auth/login", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// REGISTER
export const register = async (data: TRegisterInput | FormData) => {
    try {
        const response = await api.post("/auth/register", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// GET PROFILE
export const getProfile = async () => {
    try {
        const response = await api.get("/auth/profile");
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// LOGOUT
export const logout = async () => {
    try {
        const response = await api.post("/auth/logout");
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// FORGOT PASSWORD
export const forgotPassword = async (data: TForgotPasswordInput) => {
    try {
        const response = await api.post("/auth/forgot-password", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// RESET PASSWORD
export const resetPassword = async (data: TResetPasswordInput) => {
    try {
        const response = await api.post("/auth/reset-password", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// REQUEST EMAIL CHANGE
export const requestEmailChange = async (data: TRequestEmailChangeInput) => {
    try {
        const response = await api.post("/auth/request-email-change", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// VERIFY EMAIL CHANGE
export const verifyEmailChange = async (data: TVerifyEmailChangeInput) => {
    try {
        const response = await api.post("/auth/verify-email-change", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};

// EDIT PROFILE
export const editProfile = async (data: TEditProfileInput) => {
    try {
        const response = await api.post("/auth/edit-profile", data);
        return response.data;
    } catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw error.response?.data || error.message;
        }
        throw error;
    }
};
