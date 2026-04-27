import { z } from "zod";

export const LoginSchema = z.object({
    email: z.string().min(1, "Email is required").email("Enter valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
});

export const SignupSchema = z.object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().min(1, "Email is required").email("Enter valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm password must be at least 8 characters"),
    termsAccepted: z.boolean(),
}).refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Confirm password does not match",
}).refine((data) => data.termsAccepted, {
    path: ["termsAccepted"],
    message: "Please accept Terms of Service and Privacy Policy",
});

export type LoginFormValues = z.infer<typeof LoginSchema>;
export type SignupFormValues = z.infer<typeof SignupSchema>;