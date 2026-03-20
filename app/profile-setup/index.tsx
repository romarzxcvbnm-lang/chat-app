import Stepper from "@/layouts/Stepper";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function PersonalInfo() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const router = useRouter();

  function handleNext() {
    router.push("/profile-setup/select-photo");
  }

  return (
    <Stepper 
      title="Profile Info" 
      subtitle="Enter your personal information" 
      currentStep={1} 
      totalSteps={3}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>First Name</Text>
        {/* First Name */}
        <TextInput
          style={styles.input}
          placeholder="Enter your Firstname"
          value={firstName}
          onChangeText={setFirstName}
          placeholderTextColor="#aaa"
        />
      </View>
      {/* Middle Name */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Middle Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Middlename"
          value={middleName}
          onChangeText={setMiddleName}
          placeholderTextColor="#aaa"
        />
      </View>
      {/* Last Name */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Lastname"
          value={lastName}
          onChangeText={setLastName}
          placeholderTextColor="#aaa"
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </Stepper>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 4,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#000",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});