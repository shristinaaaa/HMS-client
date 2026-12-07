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