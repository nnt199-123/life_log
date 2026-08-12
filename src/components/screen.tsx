import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenProps = { eyebrow?: string; title: string; subtitle?: string; hideHeading?: boolean; children: ReactNode };

export function Screen({ eyebrow, title, subtitle, hideHeading = false, children }: ScreenProps) {
  const theme = useTheme();
  return <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} style={{ backgroundColor: theme.background }}>
      {!hideHeading ? <View style={styles.heading}>
        {eyebrow ? <Text style={[styles.eyebrow, { color: theme.primary }]}>{eyebrow}</Text> : null}
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.subtitle, { color: theme.textSecondary }]}>{subtitle}</Text> : null}
      </View> : null}
      {children}
    </ScrollView>
  </SafeAreaView>;
}

export function Card({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>{children}</View>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return <Text style={[styles.sectionTitle, { color: theme.text }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 }, content: { width: '100%', ...(Platform.OS === 'web' ? { maxWidth: 430, alignSelf: 'center' } : {}), padding: Spacing.three, paddingBottom: 100, gap: Spacing.three }, heading: { gap: Spacing.one, marginTop: Spacing.one },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 1.1, textTransform: 'uppercase' }, title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.6 }, subtitle: { fontSize: 14, lineHeight: 20 },
  card: { borderWidth: 1, borderRadius: Radius.medium, padding: Spacing.three, gap: Spacing.two }, sectionTitle: { fontSize: 17, fontWeight: '700', marginTop: Spacing.one },
});
