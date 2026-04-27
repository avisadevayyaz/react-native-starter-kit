import { Colors } from "@/constants/theme";
import { SignupFormValues } from "@/features/auth/schema/schema";
import { Link, useRouter } from "expo-router";
import { ArrowRight, Check, HeartIcon, Lock, Mail, User, Verified } from "lucide-react-native";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface SignupViewProps {
    errors: FieldErrors<SignupFormValues>;
    control: Control<SignupFormValues>;
    handleSubmit: () => void;
    isSubmitting: boolean;
}

export default function SignupView({ control, errors, isSubmitting, handleSubmit }: SignupViewProps) {

    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.logo}>
                    <HeartIcon size={20} color={Colors.light.accent} />
                </View>
                <Text style={styles.headerText}>Create you profile</Text>
                <Text style={styles.headerSubtext}>Begin your journey with Naseeb   </Text>
            </View>
            <View style={styles.loginCard}>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Full Name</Text>
                    <View style={styles.inputWithIcon}>
                        <User size={18} color={Colors.light.darkGray} />
                        <Controller
                            control={control}
                            name="fullName"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholderTextColor={Colors.light.darkGray}
                                    underlineColorAndroid="transparent"
                                    placeholder="Enter your full name"
                                    keyboardType="default"
                                    onChangeText={onChange}
                                    autoCapitalize="none"
                                    style={styles.input}
                                    onBlur={onBlur}
                                    value={value}
                                />
                            )}
                        />
                    </View>
                    {errors.fullName && <Text style={styles.errorText}>{errors.fullName.message}</Text>}
                </View>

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
                                    underlineColorAndroid="transparent"
                                    placeholder="********"
                                    onChangeText={onChange}
                                    secureTextEntry={true}
                                    autoCapitalize="none"
                                    style={styles.input}
                                    onBlur={onBlur}
                                    value={value}
                                />
                            )}
                        />
                    </View>
                    {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
                </View>


                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Confirm Password</Text>
                    <View style={styles.inputWithIcon}>
                        <Verified size={18} color={Colors.light.darkGray} />
                        <Controller
                            control={control}
                            name="confirmPassword"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholderTextColor={Colors.light.darkGray}
                                    underlineColorAndroid="transparent"
                                    placeholder="********"
                                    onChangeText={onChange}
                                    secureTextEntry={true}
                                    autoCapitalize="none"
                                    style={styles.input}
                                    onBlur={onBlur}
                                    value={value}
                                />
                            )}
                        />
                    </View>
                    {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>}
                </View>

                <Controller
                    control={control}
                    name="termsAccepted"
                    render={({ field: { onChange, value } }) => (
                        <Pressable
                            accessibilityState={{ checked: value }}
                            onPress={() => onChange(!value)}
                            style={styles.termsContainer}
                            accessibilityRole="checkbox"
                        >
                            <View style={[styles.checkbox, value && styles.checkboxChecked]}>
                                {value ? <Check size={14} color={Colors.light.accent} strokeWidth={3} /> : null}
                            </View>
                            <Text style={styles.termsText}>
                                I agree to the <Link style={styles.bottomTextLink} href="/signup">Terms of Service</Link> and{" "}
                                <Link style={styles.bottomTextLink} href="/signup">Privacy Policy</Link> of Islam.
                            </Text>
                        </Pressable>
                    )}
                />
                {errors.termsAccepted && <Text style={styles.errorText}>{errors.termsAccepted.message}</Text>}

                <Pressable style={[styles.loginButton]} onPress={handleSubmit} disabled={isSubmitting}>
                    <Text style={styles.loginButtonText}>Create Account</Text>
                    <ArrowRight size={20} color={Colors.light.accent} strokeWidth={2.5} />
                </Pressable>


            </View>
            <Text style={styles.bottomText}>Already have an account? <Link style={styles.bottomTextLink} href="/login">Login</Link></Text>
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
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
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
    termsContainer: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        gap: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderRadius: 6,
        borderColor: Colors.light.border,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 2,
    },
    checkboxChecked: {
        backgroundColor: Colors.light.primary,
        borderColor: Colors.light.primary,
    },
    termsText: {
        color: Colors.light.darkGray,
        fontWeight: 500,
        fontSize: 16,
        flex: 1,
        lineHeight: 22,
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