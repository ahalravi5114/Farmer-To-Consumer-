import React, { useEffect, useState } from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function SplashScreen({ navigation }) {
  const [dots, setDots] = useState(".");

  useEffect(() => {
    // Loading animation
    const interval = setInterval(() => {
      setDots((prev) => (prev === "..." ? "." : prev + "."));
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      navigation.replace("LanguageSelection");
    }, 5000); // Navigate to Onboarding after 3 seconds
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://ik.imagekit.io/zcdsz07ad/PlaceVista/AgriBazaar-removebg-preview.png?updatedAt=1742804685926",
        }}
        style={styles.image}
      />
      <Text style={styles.text}>AgriBazaar</Text>

      <View style={styles.loadingContainer}>
        <View style={styles.loadingBox}>
          <Text style={styles.loadingText}>Loading{dots}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1B5E20", // Dark Green Background
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  text: {
    marginTop: 10,
    fontSize: 42,
    fontWeight: "bold",
    fontFamily: "monospace",
    color: "#A5D6A7", // Softer light green (agriculture vibe)
  },
  loadingContainer: {
    position: "absolute",
    bottom: 50,
    alignItems: "center",
    width: "100%",
  },
  loadingBox: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    backgroundColor: "rgba(255, 255, 255, 0.1)", // Transparent white overlay
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#A5D6A7",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF", // White text for contrast
  },  
});
