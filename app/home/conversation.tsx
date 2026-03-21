import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  time: string;
  seen?: boolean
}

export default function ConversationPage() {
  const { chatName } = useLocalSearchParams<{ chatName: string }>();
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hey there!", sender: "other", time: "10:00 AM" },
    { id: "2", text: "Hello! How are you?", sender: "me", time: "10:01 AM" },
    { id: "3", text: "I'm good, thanks! What about you?", sender: "other", time: "10:02 AM" },
    { id: "4", text: "All good!", sender: "me", time: "10:03 AM", seen: true },
  ]);

  const [inputText, setInputText] = useState("");
  const [showUserInfo, setShowUserInfo] = useState(false);

  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newMessage: Message = {
      id: (messages.length + 1).toString(),
      text: inputText,
      sender: "me",
      time: timeString,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText("");

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 50);
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isMe = item.sender === "me";
    const isLastMessage = index === messages.length - 1;

    return (
      <View style={{ marginBottom: isLastMessage ? 20 : 12 }}>
        <View
          style={[
            styles.messageContainer,
            isMe ? styles.myMessageContainer : styles.otherMessageContainer,
          ]}
        >
          <Text style={isMe ? styles.myMessageText : styles.otherMessageText}>{item.text}</Text>
          <Text style={[styles.messageTime, isMe && styles.myMessageTime]}>{item.time}</Text>
        </View>

        {/* Seen indicator */}
        {isLastMessage && (
          <View style={styles.seenContainer}>
            <Image
              source={{ uri: "https://i.pravatar.cc/40?img=52" }}
              style={styles.seenIcon}
            />
            <Image
              source={{ uri: "https://i.pravatar.cc/40?img=51" }}
              style={styles.seenIcon}
            />
            <Image
              source={{ uri: "https://i.pravatar.cc/40?img=50" }}
              style={styles.seenIcon}
            />
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={18}/>
        </TouchableOpacity>

        {/* User photo */}
        <View>
            <Image source={{ uri: "https://i.pravatar.cc/150?img=50" }} style={styles.userPhoto} />
            <View style={{ position: 'absolute', bottom: 0, right: 4, width: 12, height: 12, borderRadius: 6, backgroundColor: 'green', borderWidth: 2, borderColor: '#fff' }} />
        </View>


        <TouchableOpacity onPress={() => setShowUserInfo(true)} style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{chatName}</Text>
        </TouchableOpacity>
      </View>

      {/* User Info Modal */}
      <Modal visible={showUserInfo} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=50" }}
              style={styles.modalPhoto}
            />
            <Text style={styles.modalName}>{chatName}</Text>
            <Text style={styles.modalDetails}>Status: Online</Text>
            <TouchableOpacity
              onPress={() => setShowUserInfo(false)}
              style={styles.modalCloseButton}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={"height"}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  backButton: { marginRight: 12, padding: 4 },
  userPhoto: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  headerTitleContainer: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  messageContainer: { maxWidth: "70%", marginBottom: 12, padding: 10, borderRadius: 8 },
  myMessageContainer: { backgroundColor: "#007AFF", alignSelf: "flex-end", borderTopRightRadius: 0 },
  otherMessageContainer: { backgroundColor: "#eee", alignSelf: "flex-start", borderTopLeftRadius: 0 },
  myMessageText: { color: "#fff" },
  otherMessageText: { color: "#000" },
  messageTime: { fontSize: 10, color: "#666", marginTop: 4, alignSelf: "flex-end" },
  myMessageTime: { color: "#fff" }, // time on blue bubble

  inputContainer: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 6, borderTopWidth: 0.5, borderTopColor: "#ddd", backgroundColor: "#fff" },
  input: { flex: 1, backgroundColor: "#f0f0f0", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, maxHeight: 100 },
  sendButton: { backgroundColor: "#007AFF", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  sendButtonText: { color: "#fff", fontWeight: "600" },

  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: { width: 300, backgroundColor: "#fff", borderRadius: 12, alignItems: "center", padding: 20 },
  modalPhoto: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  modalName: { fontSize: 20, fontWeight: "600" },
  modalDetails: { fontSize: 16, color: "#666", marginVertical: 8 },
  modalCloseButton: { marginTop: 12, padding: 8, backgroundColor: "#007AFF", borderRadius: 8 },
  modalCloseText: { color: "#fff", fontWeight: "600" },
  seenContainer: {
    flex: 1,
    flexDirection: "row",
    alignSelf: "flex-end",
    marginTop: 4,
  },
  seenIcon: {
    marginLeft: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fff",
  },
});