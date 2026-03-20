import Stepper from "@/layouts/Stepper";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SelectPhoto() {
  const router = useRouter();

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
      totalSteps={3}>
      <View>
        <Text>Select Photo</Text>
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
  )
}

const styles = StyleSheet.create({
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