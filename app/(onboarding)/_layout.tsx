import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="splash" />
      <Stack.Screen name="slides" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="role-select" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="sign-in" options={{ animation: 'slide_from_right' }} />
    </Stack>
  );
}
