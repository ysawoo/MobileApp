import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from '../../src/config/firebaseConfig';

const EditPost = () => {
  const { id } = useLocalSearchParams(); // Obtenemos el ID del post de la URL
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Buscamos el contenido original del post
    const fetchPost = async () => {
      const docRef = doc(db, 'posts', id as string);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setContent(docSnap.data().content);
      }
      setLoading(false);
    };
    fetchPost();
  }, [id]);

  const handleUpdate = async () => {
    if (content.trim().length === 0) return;
    try {
      const docRef = doc(db, 'posts', id as string);
      await updateDoc(docRef, { content: content.trim() });
      router.back();
    } catch (error) {
      console.error("Error al editar:", error);
    }
  };

  if (loading) return <ActivityIndicator style={{flex: 1}} color="#1d9bf0" />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
          <Text style={styles.saveButtonText}>Guardar</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.input}
        multiline
        value={content}
        onChangeText={setContent}
        autoFocus
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  cancelText: { color: '#fff', fontSize: 16 },
  saveButton: { backgroundColor: '#1d9bf0', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  saveButtonText: { color: '#fff', fontWeight: 'bold' },
  input: { color: '#fff', fontSize: 18, padding: 15, textAlignVertical: 'top' },
});

export default EditPost;