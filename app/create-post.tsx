import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importamos db y auth desde tu config
import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../src/config/firebaseConfig';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const router = useRouter();

  const handlePost = async () => {
    // Si no hay texto, no hace nada
    if (content.trim().length === 0) return;

    setIsPublishing(true);

    try {
      // Guardamos en la colección 'posts'
      await addDoc(collection(db, 'posts'), {
        content: content.trim(),
        // Usamos el email del usuario logueado o un ID genérico
        userID: auth.currentUser?.email || 'ID_PRUEBA', 
        // Usamos la hora del servidor de Firebase
        createdAt: serverTimestamp(), 
      });

      // Volver a la pantalla anterior (Inicio)
      router.back();
    } catch (error: any) {
      console.error("Error al publicar:", error);
      Alert.alert("Error", "No se pudo publicar tu post. Revisa tu conexión.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} disabled={isPublishing}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.postButton, 
            { opacity: (content.length > 0 && !isPublishing) ? 1 : 0.5 }
          ]} 
          onPress={handlePost}
          disabled={content.length === 0 || isPublishing}
        >
          {isPublishing ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.postButtonText}>Publicar</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.avatarPlaceholder} />
        <TextInput
          style={styles.input}
          placeholder="¿Qué está pasando?"
          placeholderTextColor="#6e767d"
          multiline
          autoFocus
          value={content}
          onChangeText={setContent}
          maxLength={280}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000' 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333',
  },
  cancelText: { 
    color: '#fff', 
    fontSize: 16 
  },
  postButton: {
    backgroundColor: '#1d9bf0',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
    alignItems: 'center'
  },
  postButtonText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 15
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
    textAlignVertical: 'top',
    paddingTop: 8,
  },
});

export default CreatePost;