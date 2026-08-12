import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '@/components/screen';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const moods = ['☹', '☹', '☻', '☺', '●'];

export default function JournalScreen() {
  const theme = useTheme();
  return <Screen title="Journal" subtitle="August 14, 2026">
    <Text style={[styles.prompt, { color: theme.text }]}>How was your day?</Text>
    <View style={styles.moods}>{moods.map((mood, index) => <View key={`${mood}-${index}`} style={[styles.mood, index === 4 && { backgroundColor: theme.primarySoft, borderColor: theme.primary }]}><Text style={[styles.moodText, { color: index === 4 ? theme.primary : theme.textSecondary }]}>{mood}</Text></View>)}</View>
    <Text style={[styles.todayLabel, { color: theme.textSecondary }]}>Today I...</Text>
    <Card><Text style={[styles.entry, { color: theme.text }]}>Today was productive! I studied for 2 hours in the morning. In the afternoon, I went to the gym and felt so energized. I’m proud that I didn’t gamble and stayed focused on my goals.</Text></Card>
    <View style={styles.photoLine}><Text style={[styles.photoLabel, { color: theme.text }]}>Moments from today</Text><Text style={[styles.add, { color: theme.primary }]}>Add photo</Text></View>
    <View style={styles.photos}><Photo tone="#94714C" /><Photo tone="#332A20" /><Photo tone="#7D91A4" /><View style={[styles.addPhoto, { borderColor: theme.border }]}><Text style={[styles.addPhotoText, { color: theme.textSecondary }]}>+</Text></View></View>
  </Screen>;
}

function Photo({ tone }: { tone: string }) { return <View style={[styles.photo, { backgroundColor: tone }]} />; }

const styles = StyleSheet.create({
  prompt: { fontSize: 15, fontWeight: '700', marginTop: 4 }, moods: { flexDirection: 'row', gap: 10 }, mood: { width: 34, height: 34, borderRadius: Radius.pill, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' }, moodText: { fontSize: 17 }, todayLabel: { fontSize: 12, fontWeight: '700', marginTop: 2 }, entry: { fontSize: 14, lineHeight: 21 }, photoLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, photoLabel: { fontSize: 15, fontWeight: '700' }, add: { fontSize: 12, fontWeight: '700' }, photos: { flexDirection: 'row', gap: 8 }, photo: { flex: 1, height: 62, borderRadius: Radius.small }, addPhoto: { flex: 1, height: 62, borderRadius: Radius.small, borderWidth: 1, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' }, addPhotoText: { fontSize: 25, fontWeight: '300' },
});
