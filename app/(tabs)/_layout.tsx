import { Tabs } from 'expo-router';
import { Stack } from 'expo-router';
export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" options={{ title: 'TransitTrac' }} />
      <Tabs.Screen name="about" options={{href: null,  title: 'About TransitTrac' }} />
      <Tabs.Screen name="settings" options={{ href: null, title: 'Settings' }} />
      <Tabs.Screen name="details" options={{ href: null, title: 'details' }} />
      <Tabs.Screen name="profile" options={{ title: 'You' }} />
    </Tabs>
  );
}
