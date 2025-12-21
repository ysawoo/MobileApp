import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../../src/config/firebaseConfig';

const SignUpScreen = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false); // Estado para el ojo
  const router = useRouter();

  const handleSignup = () => {
    if (email === '' || password === '' || name === '') {
      Alert.alert('Error', 'Debe completar todos los campos.');
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        Alert.alert('Éxito', 'Cuenta creada correctamente.', [
          { text: 'OK', onPress: () => router.replace('/(tabs)') }
        ]);
      })
      .catch((error) => {
    let errorMessage = 'No se pudo realizar el registro.';
    
    switch (error.code) {
      case 'auth/email-already-in-use':
        errorMessage = 'Este correo ya está registrado.';
        break;
      case 'auth/invalid-email':
        errorMessage = 'El formato del correo electrónico no es válido.';
        break;
      case 'auth/weak-password':
        errorMessage = 'La contraseña es muy corta (mínimo 6 caracteres).';
        break;
      case 'auth/password-does-not-meet-requirements':
        errorMessage = 'La contraseña debe tener al menos una letra mayúscula.';
        break;
      case 'auth/network-request-failed':
        errorMessage = 'Error de conexión. Revisa tu internet.';
        break;
    }
    
    Alert.alert('Registro fallido', errorMessage);
});
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <Ionicons name="person-add-outline" size={40} color="#fff" />
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.title}>Crea tu cuenta</Text>

            <TextInput
              style={styles.input}
              placeholder="Nombre"
              placeholderTextColor="#6e767d"
              value={name}
              onChangeText={setName}
            />

            <TextInput
              style={styles.input}
              placeholder="Correo electrónico"
              placeholderTextColor="#6e767d"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />

            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                placeholder="Contraseña"
                placeholderTextColor="#6e767d"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity 
                style={styles.eyeIcon} 
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons 
                  name={showPassword ? "eye-outline" : "eye-off-outline"} 
                  size={24} 
                  color="#6e767d" 
                />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.infoText}>
              Al registrarte, aceptas los términos de servicio y la política de privacidad.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.nextButton} onPress={handleSignup}>
            <Text style={styles.nextButtonText}>Registrarse</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  inner: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 30,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  formContainer: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    color: '#fff',
    fontSize: 18,
    paddingVertical: 15,
    marginBottom: 25,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    marginBottom: 25,
  },
  eyeIcon: {
    padding: 10,
  },
  infoText: {
    color: '#6e767d',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  footer: {
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#333',
    alignItems: 'flex-end',
  },
  nextButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 25,
    paddingVertical: 10,
  },
  nextButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SignUpScreen;