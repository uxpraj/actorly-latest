import { Stack } from 'expo-router';

export default function ActorOnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="name" />
    </Stack>
  );
}
