import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Pantalla de login */}
        <Stack.Screen 
          name="auth/index" 
          options={{ headerShown: false }} 
        />

        {/* REGISTRO DE RUTA SIGNUP */}
        <Stack.Screen 
          name="auth/signup" 
          options={{ 
            headerShown: true, 
            headerTitle: '', 
            headerStyle: { backgroundColor: '#000' }, 
            headerTintColor: '#fff',
            headerShadowVisible: false // Elimina la línea divisoria del header
          }} 
        />
        
        {/* Tus otras rutas existentes */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}