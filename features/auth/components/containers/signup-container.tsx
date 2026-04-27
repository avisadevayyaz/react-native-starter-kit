import { SignupFormValues, SignupSchema } from "@/features/auth/schema/schema";
import { showSuccessToast } from "@/lib/toast-utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import SignupView from "../views/signup-view";


export default function SignupContainer() {

    const router = useRouter();

    const form = useForm<SignupFormValues>({
        resolver: zodResolver(SignupSchema),
        defaultValues: {
            confirmPassword: "",
            password: "",
            fullName: "",
            email: "",
            termsAccepted: false,
        },
    });

    const onSubmit = async (values: SignupFormValues) => {
        try {
            console.log("Signup values...", values);
            showSuccessToast("Signup successful", "Welcome to Naseeb");
            form.reset();
            router.push('/(tabs)');

        } catch (error) {

        }
    };

    return (
        <SignupView
            isSubmitting={form.formState.isSubmitting}
            handleSubmit={form.handleSubmit(onSubmit)}
            errors={form.formState.errors}
            control={form.control}
        />
    )
}

