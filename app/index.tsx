import { error } from '@/config/error.config';
import { auth, db } from '@/config/firebase.config';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState<string>("test2@gmail.com");
  const [password, setPassword] = useState<string>("123456");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  function login() {
    setIsLoading(true);

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const q = query(
          collection(db, "users"), 
          where("uid", "==", userCredential.user.uid)
        );

        onSnapshot(q, (querySnapshot) => {
          const document = querySnapshot.docs[0];

          if ((!document || !document.data().isCompleted)) {
            router.replace("/profile-setup");
          } else {
            router.replace("/home");
          }
          setIsLoading(false);
        });
      })
      .catch((err) => {
        Alert.alert(error[err.code].title, error[err.code].message);
        setIsLoading(false);
      });
  }

  return (
    <SafeAreaView style={styles.safearea}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="height">
        <ScrollView
          contentContainerStyle={[styles.container, { flexGrow: 1 }]}
          keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>
              Sign in to continue to your account
            </Text>
          </View>
          <View
            style={[
              styles.inputContainer,
              focusedInput === "email" && styles.inputFocused,
            ]}>
            {/* Email */}
            <TextInput
              placeholder="Email"
              style={styles.input}
              onFocus={() => setFocusedInput("email")}
              onBlur={() => setFocusedInput(null)}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={(text) => setEmail(text)}
            />
          </View>
          {/* Password */}
          <View
            style={[
              styles.inputContainer, 
              focusedInput === "password" && styles.inputFocused
            ]}>
            <TextInput
              placeholder="Password"
              style={styles.input}
              secureTextEntry={!showPassword}
              onFocus={() => setFocusedInput("password")}
              onBlur={() => setFocusedInput(null)}
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={(text) => setPassword(text)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons 
                name={showPassword ? "eye-outline" : "eye-off-outline"} 
                size={18}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={login} disabled={isLoading}>
            <Text style={styles.primaryText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} disabled={isLoading}>
            <Text style={styles.secondaryText}>Sign in with Email</Text>
          </TouchableOpacity>

            <Text style={styles.footerText}>
              Don&apos;t have an account? &nbsp;
                <Link href="/register">
                  Sign up
                </Link>
            </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safearea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 40
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    color: "#000",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#555",
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    marginBottom: 14,
    paddingHorizontal: 10,
  },
  inputFocused: {
    borderColor: "#000",
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 50,
    color: "#000",
  },
  primaryButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  primaryText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "500",
  },

  secondaryButton: {
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  secondaryText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "500",
  },
  footerText: {
    marginTop: 20,
    textAlign: "center",
    color: "#666",
    fontSize: 13,
  },
});