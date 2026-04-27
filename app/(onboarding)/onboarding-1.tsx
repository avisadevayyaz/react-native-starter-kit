import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { ArrowRight } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from "react-native";


export default function Onboarding1() {

    const router = useRouter();

    return (
        <View style={styles.container}>
            <View >
                <Text style={styles.skip} onPress={() => router.push('/(auth)/login')} >skip</Text>
            </View>
            <Image source={require('@/assets/appImages/onboarding1.png')} style={styles.image} />
            <Text style={styles.title}>Find Your Perfect Match</Text>
            <Text style={styles.des}> A modern way to connect with like-minded individuals in the Muslim country community.</Text>
            <View style={styles.dots}>
                <View style={[styles.dot, { width: 30, height: 8 }]}></View>
                <View style={[styles.dot, { width: 10, height: 8, backgroundColor: Colors.light.gray }]}></View>
                <View style={[styles.dot, { width: 10, height: 8, backgroundColor: Colors.light.gray }]}></View>
            </View>

            <Pressable style={styles.nextButton} onPress={() => router.push('/onboarding-2')}>
                <Text style={styles.nextText}>Next</Text>
                <ArrowRight size={20} color={Colors.light.accent} strokeWidth={2.5} />
            </Pressable>

            <View style={styles.bottomText}>
                <Text style={styles.bottomText1} >Salam</Text>
                <Text style={styles.bottomText2} >Connect With Purpose</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, gap: 35 },
    skip: { fontSize: 16, textAlign: "right", paddingTop: 20, color: Colors.light.primary },
    image: { width: '100%', height: 300, alignSelf: "center", borderRadius: 30, objectFit: 'cover' },
    title: { fontSize: 36, fontWeight: "bold", textAlign: "center", color: Colors.light.primary },
    des: { fontSize: 16, textAlign: "center", paddingInline: 20, color: Colors.light.dark },
    dots: { flexDirection: "row", justifyContent: "center", gap: 5 },
    dot: { width: 10, height: 8, borderRadius: 50, backgroundColor: Colors.light.secondary },
    nextButton: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, backgroundColor: Colors.light.primary, padding: 10, borderRadius: 10 },
    nextText: { fontSize: 16, fontWeight: "bold", color: Colors.light.accent },
    bottomText: { fontSize: 16, textAlign: "center", color: Colors.light.dark, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 },
    bottomText1: { fontSize: 20, fontWeight: "bold", textAlign: "center", color: Colors.light.dark, flexDirection: "row", justifyContent: "center", gap: 10 },
    bottomText2: { fontSize: 16, textAlign: "center", color: Colors.light.dark, flexDirection: "row", justifyContent: "center", gap: 10 },
})