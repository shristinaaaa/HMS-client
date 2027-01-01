import { editProfileSchema, forgotPasswordSchema, loginSchema, registerSchema, requestEmailChangeSchema, resetPasswordSchema, verifyEmailChangeSchema } from "@/schema/auth.schema";
import * as yup from "yup";



export type TLoginInput=yup.InferType<typeof loginSchema>;

export type TRegisterInput=yup.InferType<typeof registerSchema>;

export type TForgotPasswordInput =yup.InferType<typeof forgotPasswordSchema>;

export type TResetPasswordInput =yup.InferType<typeof resetPasswordSchema>;
 
export type TRequestEmailChangeInput =yup.InferType<typeof requestEmailChangeSchema>;

export type TVerifyEmailChangeInput =yup.InferType<typeof verifyEmailChangeSchema>;

export type TEditProfileInput= yup.InferType<typeof editProfileSchema>;