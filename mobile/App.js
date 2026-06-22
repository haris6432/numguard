import { useState, useEffect, useCallback } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { getStoredUser, setToken, setStoredUser } from './src/lib/api';
import { colors } from './src/lib/theme';

import HomeScreen from './src/screens/HomeScreen';
import NumberDetailScreen from './src/screens/NumberDetailScreen';
import TopReportedScreen from './src/screens/TopReportedScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  const refreshUser = useCallback(async () => {
    const u = await getStoredUser();
    setUser(u);
  }, []);

  useEffect(() => { refreshUser(); }, [refreshUser]);

  async function handleLogout() {
    await setToken(null);
    await setStoredUser(null);
    await refreshUser();
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor={colors.paper} />
      <NavigationContainer
        onStateChange={refreshUser}
        theme={{
          dark: false,
          colors: {
            primary: colors.amberDeep,
            background: colors.paper,
            card: colors.paper,
            text: colors.ink,
            border: colors.line,
            notification: colors.amber,
          },
        }}
      >
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.paper },
            headerTintColor: colors.ink,
            headerTitleStyle: { fontWeight: '700' },
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={({ navigation }) => ({
              title: 'NumGuard',
              headerRight: () => (
                <TouchableOpacity onPress={() => user ? handleLogout() : navigation.navigate('Login')}>
                  <Text style={{ color: colors.amberDeep, fontWeight: '700' }}>
                    {user ? 'Log out' : 'Log in'}
                  </Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen name="NumberDetail" component={NumberDetailScreen} options={{ title: 'Number lookup' }} />
          <Stack.Screen name="TopReported" component={TopReportedScreen} options={{ title: 'Most reported' }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Log in' }} />
          <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Sign up' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
