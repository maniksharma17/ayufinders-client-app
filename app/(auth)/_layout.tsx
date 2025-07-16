import { Slot, Stack } from 'expo-router';
import 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthLayout() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
    <Stack 
    screenOptions={{
      headerShown: false,
      animation: "slide_from_bottom",
      animationDuration: 500
    }}
    >
      <Stack.Screen name='index' options={{headerShown: false}} />
      <Stack.Screen name='signup' options={{headerShown: false}} />
    </Stack>
  </SafeAreaView>
  );
}
