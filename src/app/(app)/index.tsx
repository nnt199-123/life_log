import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '@/components/screen';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const habits = [
  ['▣', 'Study IELTS', '2h', true],
  ['▤', 'Read a book', '30m', true],
  ['♟', 'Exercise', '30m', false],
  ['☕', 'No gambling', 'All day', true],
  ['⌘', 'Code', '1h', false],
] as const;

export default function TodayScreen() {
  const theme = useTheme();
  return <Screen title="Today" hideHeading>
    <View style={styles.topLine}><Text style={[styles.menu, { color: theme.text }]}>☰</Text><Text style={[styles.date, { color: theme.text }]}>Today⌄</Text><Text style={[styles.menu, { color: theme.text }]}>♧</Text></View>
    <View style={styles.greeting}><Text style={[styles.greetingTitle, { color: theme.text }]}>Keep going, Tan! <Text style={{ color: theme.primary }}>↗</Text></Text><Text style={[styles.greetingNote, { color: theme.textSecondary }]}>You’re doing great today.</Text></View>
    <View style={styles.progressSection}>
      <View style={[styles.ring, { borderColor: theme.primarySoft }]}><View style={[styles.ringInner, { borderColor: theme.primary }]}><Text style={[styles.ringValue, { color: theme.text }]}>4/6</Text><Text style={[styles.ringLabel, { color: theme.textSecondary }]}>completed</Text></View></View>
      <View style={styles.streakRow}>
        <Streak label="Daily streak" value="12 days 🔥" />
        <Streak label="Best streak" value="27 days 🔥" />
      </View>
    </View>
    <View style={styles.sectionHeading}><Text style={[styles.sectionTitle, { color: theme.text }]}>Today’s Habits</Text><Text style={[styles.edit, { color: theme.primary }]}>Edit</Text></View>
    <Card>
      {habits.map(([icon, name, duration, complete]) => <View key={name} style={styles.habitRow}>
        <View style={[styles.habitIcon, { backgroundColor: theme.primarySoft }]}><Text style={[styles.iconText, { color: theme.primary }]}>{icon}</Text></View>
        <Text style={[styles.habitName, { color: theme.text }]}>{name}</Text>
        <Text style={[styles.duration, { color: theme.textSecondary }]}>{duration}</Text>
        <View style={[styles.state, complete ? { backgroundColor: theme.primary } : { borderColor: theme.border, borderWidth: 1 }]}>{complete ? <Text style={styles.tick}>✓</Text> : null}</View>
      </View>)}
    </Card>
  </Screen>;
}

function Streak({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return <View><Text style={[styles.streakLabel, { color: theme.textSecondary }]}>{label}</Text><Text style={[styles.streakValue, { color: theme.text }]}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: -4 }, menu: { fontSize: 17, fontWeight: '600' }, date: { fontSize: 14, fontWeight: '700' },
  greeting: { gap: 2 }, greetingTitle: { fontSize: 17, fontWeight: '700' }, greetingNote: { fontSize: 12 },
  progressSection: { alignItems: 'center', gap: 16, marginTop: 4 }, ring: { width: 144, height: 144, borderRadius: Radius.pill, borderWidth: 7, alignItems: 'center', justifyContent: 'center' }, ringInner: { width: 122, height: 122, borderRadius: Radius.pill, borderTopWidth: 7, borderRightWidth: 7, alignItems: 'center', justifyContent: 'center' }, ringValue: { fontSize: 27, fontWeight: '700' }, ringLabel: { fontSize: 11 },
  streakRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-around' }, streakLabel: { fontSize: 11, textAlign: 'center' }, streakValue: { fontSize: 12, fontWeight: '700', marginTop: 3, textAlign: 'center' },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }, sectionTitle: { fontSize: 16, fontWeight: '700' }, edit: { fontSize: 13, fontWeight: '700' },
  habitRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 9 }, habitIcon: { width: 23, height: 23, borderRadius: 7, alignItems: 'center', justifyContent: 'center' }, iconText: { fontSize: 12, fontWeight: '700' }, habitName: { flex: 1, fontSize: 13, fontWeight: '600' }, duration: { fontSize: 11 }, state: { width: 18, height: 18, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' }, tick: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
});
