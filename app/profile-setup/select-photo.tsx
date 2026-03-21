import Stepper from "@/layouts/Stepper";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SelectPhoto() {
  const router = useRouter();
  const [image, setImage] = useState<string | null | undefined>(null);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1],
      base64: true,
    });

    if (!result.canceled) {
      // console.log(result.assets[0].base64);
      setImage(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  }

  function handleNext() {
    router.push("/profile-setup/other-details");
  }

  function handlePrevious() {
    router.back();
  }

  return (
    <Stepper 
      title="Select Photo" 
      subtitle="Upload a profile picture" 
      currentStep={2} 
      totalSteps={3}
    >
      <View style={{ alignItems: "center" }}>
        
        <TouchableOpacity onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatar} />
          ) : (
            <View style={styles.placeholder}>
              <Text>Select Photo</Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={[styles.button, styles.prevButton]} onPress={handlePrevious}>
            <Text style={[styles.buttonText, { color: "#000" }]}>Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Stepper>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#e2e2e2ff",
    marginBottom: 20,
  },
  placeholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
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