import { Colors } from '@/constants/theme';
import { router } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Temporary Home Screen</Text>

      <Button title="Open Onboarding 1" onPress={() => router.push('/onboarding-1')} />
      <Button title="Open Onboarding 2" onPress={() => router.push('/onboarding-2')} />
      <Button title="Open Onboarding 3" onPress={() => router.push('/onboarding-3')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 , color: Colors.light.secondary },
});