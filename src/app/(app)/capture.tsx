import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function CaptureScreen() {
  const theme = useTheme();
  return <Screen title="Capture" subtitle="Add a moment to today.">
    <View style={styles.cameraFrame}>
      <View style={styles.cameraTop}><Text style={styles.cameraText}>×</Text><Text style={styles.cameraText}>ϟ</Text></View>
      <View style={[styles.scene, { backgroundColor: '#92745B' }]}><View style={styles.windowGlow} /><View style={styles.book} /><View style={styles.cup} /></View>
      <View style={styles.cameraBottom}><Text style={styles.mode}>PHOTO</Text><View style={styles.controls}><View style={styles.thumbnail} /><View style={styles.shutter}><View style={styles.shutterInner} /></View><View style={styles.flip}><Text style={{ color: '#FFFFFF' }}>↻</Text></View></View></View>
    </View>
    <View style={[styles.note, { backgroundColor: theme.primarySoft }]}><Text style={[styles.noteText, { color: theme.textSecondary }]}>Mock capture interface only — no camera permission or photo storage yet.</Text></View>
  </Screen>;
}

const styles = StyleSheet.create({
  cameraFrame: { minHeight: 430, borderRadius: Radius.large, overflow: 'hidden', backgroundColor: '#111510', justifyContent: 'space-between' }, cameraTop: { height: 58, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, cameraText: { color: '#FFFFFF', fontSize: 25, fontWeight: '300' },
  scene: { flex: 1, overflow: 'hidden', position: 'relative' }, windowGlow: { position: 'absolute', right: 18, top: 22, width: 120, height: 150, borderRadius: 4, backgroundColor: '#DEC19B', opacity: 0.55 }, book: { position: 'absolute', width: 170, height: 95, bottom: 25, left: 70, transform: [{ rotate: '-10deg' }], backgroundColor: '#E8D9BF', borderRadius: 4 }, cup: { position: 'absolute', width: 42, height: 38, bottom: 39, right: 42, borderRadius: 7, backgroundColor: '#292622' },
  cameraBottom: { padding: 16, gap: 12 }, mode: { color: '#F2D445', textAlign: 'center', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }, controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, thumbnail: { width: 30, height: 30, borderRadius: 7, backgroundColor: '#8A6C4E' }, shutter: { width: 62, height: 62, borderRadius: Radius.pill, borderWidth: 4, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }, shutterInner: { width: 48, height: 48, borderRadius: Radius.pill, backgroundColor: '#F9F9F9' }, flip: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  note: { borderRadius: Radius.medium, padding: 13 }, noteText: { fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
