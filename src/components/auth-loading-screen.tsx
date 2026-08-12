import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Radius } from '@/constants/theme';

export function AuthLoadingScreen() {
  return <SafeAreaView style={styles.safeArea}><View style={styles.content}><View style={styles.mark}><Text style={styles.markText}>L</Text></View><Text style={styles.title}>Life Log</Text><ActivityIndicator color={Colors.light.primary} /></View></SafeAreaView>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.light.background }, content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }, mark: { width: 54, height: 54, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.light.primarySoft }, markText: { color: Colors.light.primary, fontSize: 23, fontWeight: '700' }, title: { color: Colors.light.text, fontSize: 20, fontWeight: '700' },
});
