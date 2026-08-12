import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '@/components/screen';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const blankDays = Array.from({ length: 2 });
const dates = Array.from({ length: 31 }, (_, index) => index + 1);

export default function CalendarScreen() {
  const theme = useTheme();
  return <Screen title="August 2026" subtitle="Your days, gathered together.">
    <View style={styles.monthHeader}><Text style={[styles.arrow, { color: theme.text }]}>‹</Text><Text style={[styles.monthTitle, { color: theme.text }]}>August 2026</Text><Text style={[styles.arrow, { color: theme.text }]}>›</Text></View>
    <View style={styles.calendar}>
      {weekdays.map((day) => <Text key={day} style={[styles.weekday, { color: theme.textSecondary }]}>{day}</Text>)}
      {blankDays.map((_, index) => <View key={`blank-${index}`} style={styles.day} />)}
      {dates.map((date) => <Day key={date} date={date} />)}
    </View>
    <View style={styles.selectedHeader}><Text style={[styles.selectedTitle, { color: theme.text }]}>Aug 14, 2026</Text><Text style={[styles.completion, { color: theme.primary }]}>4/6 habits completed</Text></View>
    <Card>
      <View style={styles.previewTop}><View><Text style={[styles.goodDay, { color: theme.text }]}>Good day</Text><Text style={[styles.journal, { color: theme.textSecondary }]}>Learned new grammar structures and{`\n`}did a great workout.</Text></View><View style={[styles.mood, { backgroundColor: theme.primarySoft }]}><Text>🙂</Text></View></View>
      <View style={styles.photoRow}><Photo tone="#B89061" /><Photo tone="#75593F" /><Photo tone="#A56E42" /><Photo tone="#7F9F8A" /></View>
    </Card>
  </Screen>;
}

function Day({ date }: { date: number }) {
  const theme = useTheme();
  const full = [2, 5, 8, 11, 14, 19, 24].includes(date); const partial = [3, 6, 7, 12, 13, 17, 21].includes(date); const selected = date === 14;
  return <View style={[styles.day, full && { backgroundColor: theme.primary }, partial && { backgroundColor: theme.primarySoft }, selected && styles.selectedDay]}><Text style={[styles.dayText, { color: full ? theme.primaryText : theme.text }]}>{date}</Text></View>;
}

function Photo({ tone }: { tone: string }) { return <View style={[styles.photo, { backgroundColor: tone }]}><View style={styles.photoGlow} /></View>; }

const styles = StyleSheet.create({
  monthHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: -2 }, arrow: { fontSize: 28, lineHeight: 28 }, monthTitle: { fontSize: 16, fontWeight: '700' },
  calendar: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 6 }, weekday: { width: '14.285%', fontSize: 10, textAlign: 'center', fontWeight: '700', paddingBottom: 2 }, day: { width: '14.285%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.pill }, dayText: { fontSize: 12, fontWeight: '600' }, selectedDay: { borderWidth: 2, borderColor: '#295A31' },
  selectedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 5 }, selectedTitle: { fontSize: 16, fontWeight: '700' }, completion: { fontSize: 11, fontWeight: '700' },
  previewTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 }, goodDay: { fontSize: 15, fontWeight: '700' }, journal: { fontSize: 12, lineHeight: 18, marginTop: 4 }, mood: { width: 34, height: 34, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' }, photoRow: { flexDirection: 'row', gap: 7 }, photo: { flex: 1, height: 54, borderRadius: Radius.small, overflow: 'hidden', justifyContent: 'flex-end' }, photoGlow: { height: '45%', backgroundColor: 'rgba(255,255,255,0.18)' },
});
