import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password')
      return
    }
    // Here you would call your backend API for login
    Alert.alert('Logged in', `Welcome ${email}`)
    // Navigate to HomeScreen
    router.navigate('/(tabs)/home')
  }

  const handleRegister = () => {
    // Navigate to registration screen
    router.navigate('/register')
  }

  const handleForgot = () => {
    // Show forgot password flow
    router.navigate('/forgot-password')
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#121212' : '#f9f9f9' },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
        Welcome Back
      </Text>

      <TextInput
        style={[
          styles.input,
          { backgroundColor: isDark ? '#1f1f1f' : '#fff', color: isDark ? '#fff' : '#000' },
        ]}
        placeholder="Email"
        placeholderTextColor={isDark ? '#888' : '#999'}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={[
          styles.input,
          { backgroundColor: isDark ? '#1f1f1f' : '#fff', color: isDark ? '#fff' : '#000' },
        ]}
        placeholder="Password"
        placeholderTextColor={isDark ? '#888' : '#999'}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity onPress={handleForgot}>
        <Text style={[styles.forgot, { color: '#4285F4' }]}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#4285F4' }]}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.registerContainer}>
        <Text style={{ color: isDark ? '#aaa' : '#555' }}>Don't have an account?</Text>
        <TouchableOpacity onPress={handleRegister}>
          <Text style={{ color: '#4285F4', marginLeft: 5 }}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 25,
    fontSize: 14,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
})