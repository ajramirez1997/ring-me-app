import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { MenuProvider } from 'react-native-popup-menu';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <MenuProvider>
          
          <Stack initialRouteName='login' screenOptions={{ headerShown: false }}>
            <Stack.Screen  name="login" options={{ headerShown: false,}} />
            <Stack.Screen name="(tabs)" options={{ headerShown: true, headerTitle: 'Ring Me App' }} />
          </Stack>
          <StatusBar style="auto" />

        </MenuProvider>
      </ThemeProvider>
  );
}
