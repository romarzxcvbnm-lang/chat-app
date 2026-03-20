import React, { ReactNode, useEffect, useRef } from "react";
import { Animated, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface StepperProps {
  title: string;
  subtitle: string;
  totalSteps: number;
  currentStep: number;
  children: ReactNode;
}

export default function Stepper({ title, subtitle, totalSteps, currentStep, children }: StepperProps) {
  const animatedValues = useRef(
    Array.from({ length: totalSteps }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    if (currentStep > 0 && currentStep <= totalSteps) {
      Animated.timing(animatedValues[currentStep - 1], {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }
  }, [currentStep, animatedValues, totalSteps]);

  return (
    <SafeAreaView style={styles.safearea}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="height">
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <View style={styles.stepperContainer}>
            {/* Step Segments */}
            <View style={styles.segmentsWrapper}>
              {Array.from({ length: totalSteps }).map((_, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < currentStep;
                const isCurrent = stepNumber === currentStep;

                return (
                  <View
                    key={index}
                    style={[styles.segment, index < totalSteps - 1 && { marginRight: 8 }]}
                  >
                    {isCompleted && <View style={[styles.segmentFilled, { width: "100%" }]} />}
                    {isCurrent && (
                      <Animated.View
                        style={[
                          styles.segmentFilled,
                          {
                            width: animatedValues[index]?.interpolate({
                              inputRange: [0, 1],
                              outputRange: ["0%", "100%"],
                            }),
                          },
                        ]}
                      />
                    )}
                  </View>
                );
              })}
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>

            {/* Children content */}
            <View style={styles.childrenWrapper}>{children}</View>
          </View>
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
  scrollContainer: {
    flexGrow: 1,
    padding: 24,
  },
  stepperContainer: {
    marginBottom: 24,
  },
  segmentsWrapper: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 12,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#eee",
    overflow: "hidden",
  },
  segmentFilled: {
    height: "100%",
    backgroundColor: "#000",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#8c8c8c",
    marginBottom: 16,
  },
  childrenWrapper: {
    marginTop: 12,
  },
});