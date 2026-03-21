import { auth } from '@/config/firebase.config';
import Ionicons from '@expo/vector-icons/Ionicons';
import { signOut } from '@firebase/auth';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Person {
  id: string;
  name: string;
  avatar: string;
}

interface Chat {
  id: string;
  name: string;
  message: string;
  avatar: string;
  time: string;
}

const initialPersons: Person[] = Array.from({ length: 5 }, (_, i) => ({
  id: `${i + 1}`,
  name: `Person ${i + 1}`,
  avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
}));

const initialChats: Chat[] = Array.from({ length: 5 }, (_, i) => ({
  id: `${i + 1}`,
  name: `Person ${i + 1}`,
  message: `This is a message from Person ${i + 1}`,
  avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
  time: "10:30 AM",
}));

export default function ChatPage() {
  const [persons, setPersons] = useState<Person[]>(initialPersons);
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const loadMore = () => {
    const nextIndex = persons.length + 1;
    const newPersons = Array.from({ length: 3 }, (_, i) => ({
      id: `${nextIndex + i}`,
      name: `Person ${nextIndex + i}`,
      avatar: `https://i.pravatar.cc/150?img=${nextIndex + i}`,
    }));

    const newChats = Array.from({ length: 3 }, (_, i) => ({
      id: `${chats.length + 1 + i}`,
      name: `Person ${nextIndex + i}`,
      message: `This is a message from Person ${nextIndex + i}`,
      avatar: `https://i.pravatar.cc/150?img=${nextIndex + i}`,
      time: "Now",
    }));

    setPersons((prev) => [...prev, ...newPersons]);
    setChats((prev) => [...prev, ...newChats]);
  };

  const handleLongPress = (chat: Chat) => {
    Alert.alert(
      "Chat Options",
      `You long pressed ${chat.name}`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete Chat", style: "destructive", onPress: () => deleteChat(chat.id) },
      ],
      { cancelable: true }
    );
  };

  const deleteChat = (id: string) => {
    setChats((prev) => prev.filter((chat) => chat.id !== id));
  };

  const createGroupChat = () => {
    Alert.prompt(
      "Create Group Chat",
      "Enter group name",
      (groupName) => {
        if (!groupName) return;
        const newChat: Chat = {
          id: `${chats.length + 1}`,
          name: groupName,
          message: "Group created",
          avatar: "https://i.pravatar.cc/150?img=50",
          time: "Now",
        };
        setChats((prev) => [newChat, ...prev]);
        Alert.alert("Group Chat Created", `Group "${groupName}" created successfully!`);
      }
    );
  };

  const openSettings = () => {
    // Alert.alert("Settings", "Open settings page here.");
    router.push("/profile-setup")
  };

  function logout() {
    Alert.alert("Logout", "Are you sure you want to logout?",
      [
        { text: "No", style: "cancel" },
        { 
          text: "Yes", 
          style: "destructive", 
          onPress: () =>  {
            signOut(auth);
            router.replace("/");
          }
        },
      ],
      { cancelable: true }
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 10 }}>
          <Text style={styles.headerTitle}>Chats</Text>

          <TouchableOpacity onPress={logout} style={styles.groupButton}>
            <Text style={styles.groupButtonText}>
              <Ionicons name="log-out" size={14}/>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.headerRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity onPress={createGroupChat} style={styles.groupButton}>
            <Text style={styles.groupButtonText}>
              <Ionicons name="add" size={14}/>
              Group
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={openSettings} style={styles.settingsButton}>
            <Text style={styles.settingsButtonText}>
              <Ionicons name="settings-outline" size={18}/>
            ️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Stories */}
      <View style={styles.storiesContainer}>
        <FlatList
          data={persons}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, alignItems: "center" }} // vertically center avatars
          renderItem={({ item }) => (
            <View style={styles.storyItem}>
              <View>
                <Image source={{ uri: item.avatar }} style={styles.storyAvatar} />
                <View style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: 'green', borderWidth: 2, borderColor: '#fff' }} />
              </View>
              <Text style={styles.storyName} numberOfLines={1}>
                {item.name}
              </Text>
            </View>
          )}
        />
      </View>

      {/* Chats */}
      <FlatList
        data={chats.filter((chat) => chat.name.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatItem}
            onLongPress={() => handleLongPress(item)}
            onPress={() => router.push({
                pathname: "/home/conversation",
                params: { chatName: item.name }
            })}
          >
            <View>
                <Image source={{ uri: item.avatar }} style={styles.chatAvatar} />
                <View style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: 'green', borderWidth: 2, borderColor: '#fff' }} />
            </View>
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={styles.chatTime}>{item.time}</Text>
              </View>
              <Text style={styles.chatMessage} numberOfLines={1}>
                {item.message}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  headerTitle: { fontSize: 24, fontWeight: "700", marginBottom: 8 },
  headerRow: { flexDirection: "row", alignItems: "center" },
  searchInput: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },
  groupButton: {
    marginLeft: 12,
    backgroundColor: "#000",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  groupButtonText: { color: "#fff", fontWeight: "600" },
  settingsButton: {
    marginLeft: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  settingsButtonText: { fontSize: 18 },
  storiesContainer: {
    height: 100,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    justifyContent: "center",
  },
  storyItem: { alignItems: "center", marginRight: 16, justifyContent: "center" },
  storyAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    // borderWidth: 2,
    // borderColor: "#000",
  },
  storyName: { marginTop: 4, fontSize: 12, maxWidth: 60, textAlign: "center" },
  chatItem: { flexDirection: "row", marginBottom: 20, alignItems: "center" },
  chatAvatar: { width: 50, height: 50, borderRadius: 25 },
  chatContent: { flex: 1, marginLeft: 12, borderBottomWidth: 0.5, borderBottomColor: "#eee", paddingBottom: 12 },
  chatHeader: { flexDirection: "row", justifyContent: "space-between" },
  chatName: { fontWeight: "600", fontSize: 16 },
  chatTime: { fontSize: 12, color: "#888" },
  chatMessage: { fontSize: 14, color: "#666", marginTop: 4 },
});