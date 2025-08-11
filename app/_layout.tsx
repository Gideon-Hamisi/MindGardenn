import { Tabs } from 'expo-router';
import { useEffect } from 'react';
import { initializeDatabase } from '~/data/db';

export default function RootLayout() {
  useEffect(() => {
    initializeDatabase().catch((err) => console.warn('DB init error', err));
  }, []);

  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="index" options={{ title: 'Check-in' }} />
      <Tabs.Screen name="history" options={{ title: 'History' }} />
      <Tabs.Screen name="review" options={{ title: 'Weekly Review' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}