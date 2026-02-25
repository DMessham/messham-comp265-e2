import { Stack } from 'expo-router';

import { StatusBar } from 'expo-status-bar';

export default function Layout() {
  return (
    
    <>
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#31641e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      {/* Optionally configure static options outside the route.*/}
      
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      
    </Stack>
    <StatusBar/>
    </>
  );
}
