import { Colors } from "@/constants/theme";
import { LoginFormValues } from "@/features/auth/schema/schema";
import { Link, useRouter } from "expo-router";
import { Apple, HeartIcon, Lock, Mail } from "lucide-react-native";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface LoginViewProps {
    errors: FieldErrors<LoginFormValues>;
    control: Control<LoginFormValues>;
    handleSubmit: () => void;
    isSubmitting: boolean;
}

export default function LoginView({ control, errors, isSubmitting, handleSubmit }: LoginViewProps) {

    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.logo}>
                    <HeartIcon size={20} color={Colors.light.accent} />
                </View>
                <Text style={styles.headerText}>Halal Harmony</Text>
                <Text style={styles.headerSubtext}>Intentional Dating for Muslims</Text>
            </View>
            <View style={styles.loginCard}>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Email Address</Text>
                    <View style={styles.inputWithIcon}>
                        <Mail size={18} color={Colors.light.darkGray} />
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholderTextColor={Colors.light.darkGray}
                                    underlineColorAndroid="transparent"
                                    placeholder="example@naseeb.com"
                                    keyboardType="email-address"
                                    onChangeText={onChange}
                                    autoCapitalize="none"
                                    style={styles.input}
                                    onBlur={onBlur}
                                    value={value}
                                />
                            )}
                        />
                    </View>
                    {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWithIcon}>
                        <Lock size={18} color={Colors.light.darkGray} />
                        <Controller
                            control={control}
                            name="password"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholderTextColor={Colors.light.darkGray}
                                    placeholder="********"
                                    onChangeText={onChange}
                                    secureTextEntry={true}
                                    autoCapitalize="none"
                                    style={styles.input}
                                    onBlur={onBlur}
                                    value={value}
                                    underlineColorAndroid="transparent"
                                />
                            )}
                        />
                    </View>
                    {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
                </View>

                <Text style={styles.forgotPassword} onPress={() => router.push('/(auth)/forgot-password')}>Forgot Password?</Text>

                <Pressable style={[styles.loginButton]} onPress={handleSubmit} disabled={isSubmitting}>
                    <Text style={styles.loginButtonText}>Login</Text>
                </Pressable>

                <View style={styles.dividerContainer}>
                    <View style={styles.divider}></View>
                    <Text style={styles.dividerText}>OR</Text>
                    <View style={styles.divider}></View>
                </View>

                <View style={styles.appleContainer}>
                    <Apple size={20} color={Colors.light.darkGray} />
                    <Text style={styles.appleText}>Continou with Apple</Text>
                </View>
            </View>
            <Text style={styles.bottomText}>Don't have an account? <Link style={styles.bottomTextLink} href="/signup">Sign up</Link></Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        gap: 30,
        flex: 1,
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        gap: 5,
    },
    logo: {
        backgroundColor: Colors.light.primary,
        borderRadius: 12,
        padding: 16,
    },
    headerText: {
        color: Colors.light.primary,
        fontWeight: 700,
        fontSize: 40,
    },
    headerSubtext: {
        color: Colors.light.dark,
        fontSize: 16,
    },
    loginCard: {
        backgroundColor: Colors.light.background,
        borderColor: Colors.light.border,
        borderRadius: 12,
        borderWidth: 1,
        width: '100%',
        padding: 20,
        gap: 15,
    },
    inputContainer: {
        gap: 8
    },
    label: {
        color: Colors.light.dark,
        fontWeight: 500,
        fontSize: 16,
    },
    input: {
        color: Colors.light.dark,
        outlineStyle: 'solid',
        fontWeight: 500,
        outlineWidth: 0,
        borderWidth: 0,
        height: '100%',
        width: '100%',
        fontSize: 16,
    },
    inputWithIcon: {
        borderColor: Colors.light.border,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        borderWidth: 1,
        height: 42,
        gap: 5,
    },
    errorText: {
        color: Colors.light.danger,
        fontWeight: 500,
        fontSize: 12,
    },
    forgotPassword: {
        color: Colors.light.primary,
        textAlign: 'right',
        fontWeight: 500,
        fontSize: 16,
    },
    loginButton: {
        backgroundColor: Colors.light.primary,
        borderRadius: 12,
        width: '100%',
        padding: 10,
    },
    loginButtonDisabled: {
        opacity: 0.6,
    },
    loginButtonText: {
        color: Colors.light.background,
        textAlign: 'center',
        fontWeight: 500,
        fontSize: 16,
    },
    dividerContainer: {
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    divider: {
        backgroundColor: Colors.light.gray,
        height: 1,
        flex: 1,
    },
    dividerText: {
        color: Colors.light.darkGray,
        fontWeight: 500,
        fontSize: 16,
    },
    appleContainer: {
        borderColor: Colors.light.border,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        borderWidth: 1,
        padding: 10,
        gap: 10,
    },
    appleText: {
        color: Colors.light.darkGray,
        fontWeight: 500,
        fontSize: 16,
    },

    bottomText: {
        color: Colors.light.darkGray,
        fontWeight: 500,
        fontSize: 16,
    },
    bottomTextLink: {
        color: Colors.light.primary,
        fontWeight: 500,
        fontSize: 16,
    },
})