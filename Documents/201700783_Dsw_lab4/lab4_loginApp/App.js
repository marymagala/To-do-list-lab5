
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';

export default function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = () => {
    if (username.trim().length === 0 || password.trim().length === 0) {
      setMessage('❌ Please enter both username and password.');
    } else if (username.trim().toLocaleLowerCase() === 'admin' && password === '1234') {
      setMessage('✅ Login successful!');
    } else {
      setMessage('❌ Invalid credentials. Try again.');
    }
  };


return (
  <View style={styles.container}>
    <Text style={styles.title}>Welcome, please log in</Text>

    <TextInput placeholder='Enter your username' value={username}
      onChangeText={setUsername} style={styles.input}

    />
    <TextInput placeholder='Enter your password' value={password}
      onChangeText={setPassword} style={styles.input}
      secureTextEntry={true}

    />

    <Button title="Login" onPress={handleLogin} />

    {message !== '' && (
      <Text
        style={[
          styles.message,
          message.includes('success') ? styles.success : styles.error,
        ]}
      >
        {message}
      </Text>
    )}

  </View>
)}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginVertical: 8,
    backgroundColor: '#fff',
  },
  message: {
    textAlign: 'center',
    marginTop: 15,
    fontSize: 16,
    fontWeight: 'bold',
  },
  success: {
    color: 'green',
  },
  error: {
    color: 'red',
  },
});


