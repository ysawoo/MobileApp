import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert // <--- Agregamos Alert para la confirmación
  ,



  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from '../../src/config/firebaseConfig';

const HomeScreen = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
      setLoading(false);
    }, (error) => {
      console.log("ERROR:", error.message);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Función de borrado con confirmación
  const confirmDelete = (postId: string) => {
    Alert.alert(
      "Eliminar post",
      "¿Estás seguro de que quieres borrar esto?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Eliminar", 
          style: "destructive", 
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'posts', postId));
            } catch (error) {
              console.log("Error al borrar:", error);
            }
          } 
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.postContainer}>
      <View style={styles.avatar} />
      <View style={styles.postContent}>
        <View style={styles.postHeader}>
          <Text style={styles.userName}>Usuario</Text>
          <Text style={styles.userHandle}>@{item.userID || 'anonimo'}</Text>
        </View>
        <Text style={styles.contentText}>{item.content}</Text>
        <View style={styles.postActions}>
          <Ionicons name="chatbubble-outline" size={18} color="#6e767d" />
          <Ionicons name="refresh-outline" size={18} color="#6e767d" />
          <Ionicons name="heart-outline" size={18} color="#6e767d" />
          {/* NUEVO BOTÓN DE EDITAR */}
          <TouchableOpacity onPress={() => router.push(`/edit-post/${item.id}` as any)}>
    <Ionicons name="pencil-outline" size={18} color="#6e767d" />
  </TouchableOpacity>
          {/* Cambiamos los tres puntos por una X roja para que sea obvio */}
          <TouchableOpacity onPress={() => confirmDelete(item.id)}>
            <Ionicons name="close-circle-outline" size={20} color="#f4212e" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Inicio</Text>
      </View>
      
      {loading ? (
        <ActivityIndicator size="large" color="#1d9bf0" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={posts}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => router.push('/create-post' as any)}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  topBar: { height: 50, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 0.5, borderBottomColor: '#333' },
  topBarTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  postContainer: { flexDirection: 'row', padding: 15 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#333', marginRight: 12 },
  postContent: { flex: 1 },
  postHeader: { flexDirection: 'row', marginBottom: 4 },
  userName: { color: '#fff', fontWeight: 'bold', fontSize: 16, marginRight: 5 },
  userHandle: { color: '#6e767d', fontSize: 15 },
  contentText: { color: '#fff', fontSize: 15, lineHeight: 20 },
  postActions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingRight: 40 },
  separator: { height: 0.5, backgroundColor: '#333' },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#1d9bf0', width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', elevation: 5 },
});

export default HomeScreen;