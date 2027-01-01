import * as yup from "yup";

export const loginSchema = yup.object({
    email: yup.string().email("invalid email format").required("email is required"),
    password: yup.string().required("password is required"),
});

export const registerSchema = yup.object({
  // Common fields
  full_name: yup
    .string()
    .trim()
    .min(3, "Full name must be at least 3 characters")
    .required("Full name is required"),

  email: yup
    .string()
    .trim()
    .email("Invalid email format")
    .required("Email is required"),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),

  c_password: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),

  phone: yup
    .string()
    .optional(),

  role: yup
    .mixed<"patient" | "doctor" | "receptionist">()
    .oneOf(
      ["patient", "doctor", "receptionist"],
      "Invalid registration role"
    )
    .default("patient")
    .required("Role is required"),

  // Patient-specific fields
  date_of_birth: yup.string().when("role", {
    is: "patient",
    then: (schema) =>
      schema.required("Date of birth is required"),
    otherwise: (schema) => schema.optional(),
  }),

  gender: yup.string().when("role", {
    is: "patient",
    then: (schema) =>
      schema.required("Gender is required"),
    otherwise: (schema) => schema.optional(),
  }),

  blood_group: yup.string().when("role", {
    is: "patient",
    then: (schema) =>
      schema.required("Blood group is required"),
    otherwise: (schema) => schema.optional(),
  }),

  address: yup.string().when("role", {
    is: "patient",
    then: (schema) =>
      schema.required("Address is required"),
    otherwise: (schema) => schema.optional(),
  }),

  emergency_contact: yup.string().when("role", {
    is: "patient",
    then: (schema) =>
      schema.required("Emergency contact is required"),
    otherwise: (schema) => schema.optional(),
  }),

  // Doctor-specific fields
  category: yup.string().when("role", {
    is: "doctor",
    then: (schema) =>
      schema.required("Doctor category is required"),
    otherwise: (schema) => schema.optional(),
  }),

  qualification: yup.string().when("role", {
    is: "doctor",
    then: (schema) =>
      schema.required("Qualification is required"),
    otherwise: (schema) => schema.optional(),
  }),

  license_number: yup.string().when("role", {
    is: "doctor",
    then: (schema) =>
      schema.required("License number is required"),
    otherwise: (schema) => schema.optional(),
  }),

  experience: yup.number().when("role", {
    is: "doctor",
    then: (schema) =>
      schema
        .typeError("Experience must be a number")
        .min(0, "Experience cannot be negative")
        .optional(),
    otherwise: (schema) => schema.optional(),
  }),
});

export const forgotPasswordSchema=yup.object({
  email:yup.string().trim().email("Invalid email format").required("Email is required"),
});

export const resetPasswordSchema=yup.object({
  email:yup.string().trim().email("Invalid email format").required("Email is required"),
  otp:yup.string().trim().required("Otp is required"),
  newPassword:yup.string().min(8,"Password must be atleast 8 characters").required("New password must is required"),
  confirmPassword:yup.string().required("Please confirm your password").oneOf([yup.ref("newPassword")],"passwords don't match"),
});

export const requestEmailChangeSchema= yup.object({
  newEmail:yup.string().trim().email("Invalid email format").required("New email is required"),
});

export const verifyEmailChangeSchema= yup.object({
  otp:yup.string().trim().required("OTP is required").length(6,"OTP must be 6 digits").matches(/^[0-9]+$/,'OTP must contain only numbers'),
});

export const editProfileSchema= yup.object({
  full_name:yup.string().trim().min(3,"full name must be atleast 3 characters").max(30,"full name cannot exceed 30 characters").optional(),
  phone:yup.string().optional().nullable().test("phone-length","phone number must be between 10 and 15 characters",(value)=> value ===undefined || value===null || (value.length >=10 && value.length <=15 )),
});