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

export default function RegisterScreen() {

  const router = useRouter();
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleRegister = () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields')
      return
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match')
      return
    }

    // Call backend API here to register
    Alert.alert('Registered', `Account created for ${email}`)
    router.navigate('/login')
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#121212' : '#f9f9f9' },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
        Create Account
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

      <TextInput
        style={[
          styles.input,
          { backgroundColor: isDark ? '#1f1f1f' : '#fff', color: isDark ? '#fff' : '#000' },
        ]}
        placeholder="Confirm Password"
        placeholderTextColor={isDark ? '#888' : '#999'}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#4285F4' }]}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <View style={styles.registerContainer}>
        <Text style={{ color: isDark ? '#aaa' : '#555' }}>Already have an account?</Text>
        <TouchableOpacity onPress={() => router.navigate('/login')}>
          <Text style={{ color: '#4285F4', marginLeft: 5 }}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  input: { paddingHorizontal: 15, paddingVertical: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
  button: { paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  registerContainer: { flexDirection: 'row', justifyContent: 'center' },
})