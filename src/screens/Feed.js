import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../../supabase';

export default function Feed({ navigation }) {
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    const user = supabase.auth.user();

    if (!user) {
      navigation.replace('Login');
      return;
    }

    const { data, error } = await supabase
      .from('posts')
      .select('id, user_email, content, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      alert(error.message);
    } else {
      setPosts(data);
    }
  };

  // 🔁 Runs EVERY time screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadPosts();
    }, []),
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Feed</Text>
        <Pressable onPress={handleLogout}>
          <Text style={styles.logout}>Logout</Text>
        </Pressable>
      </View>

      <ScrollView>
        {posts.map(post => (
          <View key={post.id} style={styles.post}>
            <Text style={styles.user}>@{post.user_email?.split('@')[0]}</Text>
            <Text style={styles.content}>{post.content}</Text>
          </View>
        ))}
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('CreatePost')}
      >
        <Text style={styles.plus}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { color: '#fff', fontSize: 24, marginBottom: 16 },
  post: {
    borderBottomWidth: 1,
    borderBottomColor: '#2f3336',
    paddingVertical: 12,
  },
  user: { color: '#1da1f2', marginBottom: 4 },
  content: { color: '#fff' },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#1da1f2',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logout: {
    color: '#1da1f2',
    fontSize: 16,
  },
  plus: { color: '#fff', fontSize: 32 },
});
