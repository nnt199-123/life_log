import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '@/components/screen';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { supabase } from '@/lib/supabase';

export default function MeScreen() {
  const theme = useTheme();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const signOut = async () => {
    setIsSigningOut(true);
    await supabase.auth.signOut();
    setIsSigningOut(false);
  };

  return <Screen title="Profile" subtitle="A quiet record of your progress.">
    <Card>
      <View style={styles.profile}><View style={[styles.avatar, { backgroundColor: '#B58F70' }]}><Text style={styles.avatarText}>T</Text></View><View style={{ flex: 1 }}><Text style={[styles.name, { color: theme.text }]}>Tan</Text><Text style={[styles.quote, { color: theme.textSecondary }]}>“Focus on progress, not perfection.”</Text></View><Text style={[styles.settings, { color: theme.textSecondary }]}>⚙</Text></View>
      <View style={[styles.divider, { backgroundColor: theme.border }]} />
      <View style={styles.metrics}><Metric value="98" label="Total days" /><Metric value="73" label="Completed" /><Metric value="12" label="Streak" /></View>
    </Card>
    <View style={styles.monthRow}><Text style={[styles.monthLabel, { color: theme.text }]}>This month</Text><Text style={[styles.monthValue, { color: theme.primary }]}>85% complete</Text></View>
    <View style={styles.memory}><View><Text style={[styles.memoryTitle, { color: theme.text }]}>August memories</Text><Text style={[styles.memoryNote, { color: theme.textSecondary }]}>12 days logged · 8 photos</Text></View><View style={styles.memoryPhotos}><Photo tone="#9B7655" /><Photo tone="#67513F" /><Photo tone="#83909A" /></View></View>
    <View style={[styles.menu, { borderTopColor: theme.border }]}>{['Habits', 'Journal', 'Photos', 'Statistics', 'Settings'].map((item) => <View key={item} style={styles.menuRow}><Text style={[styles.menuLabel, { color: theme.text }]}>{item}</Text><Text style={[styles.chevron, { color: theme.textTertiary }]}>›</Text></View>)}</View>
    <Pressable onPress={signOut} disabled={isSigningOut} style={({ pressed }) => [styles.signOut, { borderColor: theme.border }, (pressed || isSigningOut) && styles.signOutPressed]}><Text style={[styles.signOutText, { color: theme.textSecondary }]}>{isSigningOut ? 'Signing out…' : 'Sign out'}</Text></Pressable>
  </Screen>;
}

function Metric({ value, label }: { value: string; label: string }) { const theme = useTheme(); return <View style={styles.metric}><Text style={[styles.metricValue, { color: theme.text }]}>{value}</Text><Text style={[styles.metricLabel, { color: theme.textSecondary }]}>{label}</Text></View>; }
function Photo({ tone }: { tone: string }) { return <View style={[styles.photo, { backgroundColor: tone }]} />; }

const styles = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12 }, avatar: { width: 52, height: 52, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' }, name: { fontSize: 17, fontWeight: '700' }, quote: { fontSize: 11, lineHeight: 16, marginTop: 2 }, settings: { fontSize: 16 }, divider: { height: 1, marginVertical: 4 }, metrics: { flexDirection: 'row', justifyContent: 'space-between' }, metric: { alignItems: 'center', flex: 1 }, metricValue: { fontSize: 17, fontWeight: '700' }, metricLabel: { fontSize: 10, marginTop: 2 },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, monthLabel: { fontSize: 16, fontWeight: '700' }, monthValue: { fontSize: 12, fontWeight: '700' },
  memory: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }, memoryTitle: { fontSize: 14, fontWeight: '700' }, memoryNote: { fontSize: 11, marginTop: 3 }, memoryPhotos: { flexDirection: 'row', gap: 4 }, photo: { width: 30, height: 38, borderRadius: 6 },
  menu: { borderTopWidth: 1 }, menuRow: { minHeight: 43, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, menuLabel: { fontSize: 14, fontWeight: '600' }, chevron: { fontSize: 22, fontWeight: '300' },
  signOut: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: Radius.pill, paddingHorizontal: 14, paddingVertical: 8, marginTop: 4 }, signOutPressed: { opacity: 0.6 }, signOutText: { fontSize: 12, fontWeight: '700' },
});
