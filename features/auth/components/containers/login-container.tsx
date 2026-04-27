import { LoginFormValues, LoginSchema } from "@/features/auth/schema/schema";
import { showErrorToast, showSuccessToast } from "@/lib/toast-utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import LoginView from "../views/login-view";


export default function LoginContainer() {

    const router = useRouter();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            password: "",
            email: "",
        },
    });

    const onSubmit = async (values: LoginFormValues) => {
        try {
            console.log("Login values...", values);
            showSuccessToast('Login successful', 'Welcome back');
            form.reset();
            router.push('/(tabs)');
        } catch (error) {
            showErrorToast('Login failed', 'Invalid email or password');


        }
    };

    return (
        <LoginView
            isSubmitting={form.formState.isSubmitting}
            handleSubmit={form.handleSubmit(onSubmit)}
            errors={form.formState.errors}
            control={form.control}
        />
    )
}

