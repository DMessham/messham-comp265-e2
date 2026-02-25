import { Tabs } from 'expo-router';
export default function TabLayout() {
  return (
    <Tabs >
      <Tabs.Screen name="home" options={{title: 'TransitTrack' }} />
      <Tabs.Screen name="profile" options={{ headerShown: false }} />
      <Tabs.Screen name="+not-found" options={{ href: null, title: 'TransitTrack: ERROR' }} />
    </Tabs>
  );
}