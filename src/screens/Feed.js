import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

export default function Feed({ navigation }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function init() {
      const { data: sessionData } = await supabase.auth.getSession();

      if (!sessionData.session) {
        navigation.replace("Login");
        return;
      }

      const { data } = await supabase
        .from("posts")
        .select("id, user_email, content, created_at")
        .order("created_at", { ascending: false });

      if (data) setPosts(data);
    }

    init();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feed</Text>

      <ScrollView>
        {posts.map((post) => (
          <View key={post.id} style={styles.post}>
            <Text style={styles.user}>
              @{post.user_email?.split("@")[0] || "anonymous"}
            </Text>
            <Text style={styles.content}>{post.content}</Text>
          </View>
        ))}
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate("CreatePost")}
      >
        <Text style={styles.plus}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },
  title: { color: "#fff", fontSize: 24, marginBottom: 16 },
  post: {
    borderBottomWidth: 1,
    borderBottomColor: "#2f3336",
    paddingVertical: 12,
  },
  user: { color: "#1da1f2" },
  content: { color: "#fff" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "#1da1f2",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  plus: { color: "#fff", fontSize: 32 },
});
