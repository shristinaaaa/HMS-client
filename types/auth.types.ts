import { editProfileSchema, forgotPasswordSchema, loginSchema, registerSchema, requestEmailChange, resetPasswordSchema, verifyEmailChange } from "@/schema/auth.schema";
import * as yup from "yup";



export type TLoginInput=yup.InferType<typeof loginSchema>;

export type TRegisterInput=yup.InferType<typeof registerSchema>;

export type TForgotPasswordInput =yup.InferType<typeof forgotPasswordSchema>;

export type TResetPasswordInput =yup.InferType<typeof resetPasswordSchema>;
 
export type TRequestEmailChangeInput =yup.InferType<typeof requestEmailChange>;

export type TVerifyEmailChangeInput =yup.InferType<typeof verifyEmailChange>;

export type TEditProfileInput= yup.InferType<typeof editProfileSchema>;