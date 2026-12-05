import { loginSchema } from "@/schema/auth.schema";
import * as yup from "yup";



export type TLoginInput=yup.InferType<typeof loginSchema>;