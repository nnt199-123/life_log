import { Tabs } from 'expo-router';
import { Platform, StyleSheet, Text } from 'react-native';

import { Colors, Radius } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.light.primary,
        tabBarInactiveTintColor: Colors.light.textTertiary,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
        tabBarIcon: ({ focused, color }) => (
          <Text style={[styles.icon, { color }, route.name === 'capture' && styles.captureIcon]}>
            {iconForRoute(route.name, focused)}
          </Text>
        ),
      })}>
      <Tabs.Screen name="index" options={{ title: 'Today' }} />
      <Tabs.Screen name="calendar" options={{ title: 'Calendar' }} />
      <Tabs.Screen name="capture" options={{ title: 'Capture' }} />
      <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
      <Tabs.Screen name="me" options={{ title: 'Me' }} />
    </Tabs>
  );
}

function iconForRoute(route: string, focused: boolean) {
  const icons: Record<string, string> = {
    index: focused ? '◉' : '○',
    calendar: '▦',
    capture: '+',
    journal: '✎',
    me: focused ? '◉' : '○',
  };
  return icons[route] ?? '○';
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.light.surface,
    borderTopColor: Colors.light.border,
    height: 72,
    paddingTop: 7,
    paddingBottom: 7,
    ...(Platform.OS === 'web' ? { alignSelf: 'center', width: '100%', maxWidth: 430 } : {}),
  },
  label: { fontSize: 11, fontWeight: '600' },
  icon: { fontSize: 18, fontWeight: '600', lineHeight: 20 },
  captureIcon: { backgroundColor: Colors.light.primary, color: Colors.light.primaryText, width: 34, height: 34, lineHeight: 31, textAlign: 'center', borderRadius: Radius.pill, fontSize: 26, overflow: 'hidden' },
});
