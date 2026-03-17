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

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'

  const [email, setEmail] = useState('')

  const handleReset = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email')
      return
    }

    // Call backend API to send reset link
    Alert.alert('Password Reset', `A reset link has been sent to ${email}`)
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
        Forgot Password
      </Text>

      <TextInput
        style={[
          styles.input,
          { backgroundColor: isDark ? '#1f1f1f' : '#fff', color: isDark ? '#fff' : '#000' },
        ]}
        placeholder="Enter your email"
        placeholderTextColor={isDark ? '#888' : '#999'}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#4285F4' }]}
        onPress={handleReset}
      >
        <Text style={styles.buttonText}>Send Reset Link</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.navigate('/login')}>
        <Text style={{ color: '#4285F4', textAlign: 'center', marginTop: 20 }}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  input: { paddingHorizontal: 15, paddingVertical: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
  button: { paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
})