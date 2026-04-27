import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from "react-native";


export default function Onboarding3() {

    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <ArrowLeft onPress={() => router.push('/onboarding-2')} size={20} color={Colors.light.primary} strokeWidth={2.5} />
                <Text style={styles.headerText} >Naseeb</Text>
            </View>
            <Image source={require('@/assets/appImages/onboarding3.png')} style={styles.image} />
            <Text style={styles.title}>Connect With Purpose</Text>
            <Text style={styles.des}>Find your soulmate, build meaningful relationships and create a future together. How Salam can help you find your perfect match.</Text>
            <View style={styles.dots}>
                <View style={[styles.dot, { width: 10, height: 8, backgroundColor: Colors.light.gray }]}></View>
                <View style={[styles.dot, { width: 10, height: 8, backgroundColor: Colors.light.gray }]}></View>
                <View style={[styles.dot, { width: 30, height: 8 }]}></View>
            </View>

            <Pressable style={styles.nextButton} onPress={() => router.push('/(auth)/login')}>
                <Text style={styles.nextText}>Get Started</Text>
                <ArrowRight size={20} color={Colors.light.accent} strokeWidth={2.5} />
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, gap: 35 },
    header: { flexDirection: "row", alignItems: "center", paddingTop: 20, gap: 150 },
    headerText: { fontSize: 20, fontWeight: "bold", textAlign: "center", color: Colors.light.primary },
    image: { width: '100%', height: 300, alignSelf: "center", borderRadius: 30, objectFit: 'cover' },
    title: { fontSize: 26, fontWeight: "bold", textAlign: "center", color: Colors.light.primary },
    des: { fontSize: 16, textAlign: "center", paddingInline: 10, color: Colors.light.dark },
    dots: { flexDirection: "row", justifyContent: "center", gap: 5 },
    dot: { width: 10, height: 8, borderRadius: 50, backgroundColor: Colors.light.secondary },
    nextButton: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, backgroundColor: Colors.light.primary, padding: 10, borderRadius: 10 },
    nextText: { fontSize: 16, fontWeight: "bold", color: Colors.light.accent },
    bottomText: { fontSize: 16, textAlign: "center", color: Colors.light.dark, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 },
    bottomText1: { fontSize: 20, fontWeight: "bold", textAlign: "center", color: Colors.light.dark, flexDirection: "row", justifyContent: "center", gap: 10 },
    bottomText2: { fontSize: 16, textAlign: "center", color: Colors.light.dark, flexDirection: "row", justifyContent: "center", gap: 10 },
})