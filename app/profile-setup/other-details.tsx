import Stepper from "@/layouts/Stepper";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SelectPhoto() {
  const router = useRouter();

  const [age, setAge] = useState("");
  const [gender, setGender] = useState<string | null>(null);

  function handleNext() {
    router.replace("/home");
  }

  function handlePrevious() {
    router.back();
  }

  return (
    <Stepper 
      title="Other Details" 
      subtitle="Add more info about yourself" 
      currentStep={3} 
      totalSteps={3}
    >
      <View>
        <Text style={styles.label}>Age</Text>
        <TextInput
          placeholder="Enter your age"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
          style={styles.input}
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderRow}>
          {["Male", "Female", "Other"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.genderButton,
                gender === item && styles.genderSelected,
              ]}
              onPress={() => setGender(item)}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === item && styles.genderTextSelected,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.buttonsRow}>
          <TouchableOpacity
            style={[styles.button, styles.prevButton]}
            onPress={handlePrevious}
          >
            <Text style={[styles.buttonText, { color: "#000" }]}>
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Stepper>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    height: 50,
  },
  genderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    alignItems: "center",
    marginRight: 8,
  },
  genderSelected: {
    backgroundColor: "#000",
  },
  genderText: {
    color: "#000",
  },
  genderTextSelected: {
    color: "#fff",
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    flex: 1,
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  prevButton: {
    backgroundColor: "#fff",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#000",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});