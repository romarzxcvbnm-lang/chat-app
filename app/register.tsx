import { auth } from '@/config/firebase.config';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen() {
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();

  function register() {
    // console.log(auth, email, password);
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // const user = userCredential.user;
        router.push("/profile-setup");
      })
      .catch((error) => {
        Alert.alert(error.code, error.message);
      });
  }

  return (
    <SafeAreaView style={styles.safearea}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="height">
        <ScrollView
          contentContainerStyle={[styles.container, { flexGrow: 1 }]}
          keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Enter your email and password to get started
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
              onChangeText={(text) => setPassword(text)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons 
                name={showPassword ? "eye-outline" : "eye-off-outline"} 
                size={18}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={() => register()}>
            <Text style={styles.primaryText}>Sign up</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>Sign up with Email</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Already have an account? &nbsp;
              <Link href="/">
                Sign in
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