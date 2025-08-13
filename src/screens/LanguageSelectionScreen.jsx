import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import i18n from "../localization/i18n";

export default function LanguageSelectionScreen({ navigation }) {
  const handleLanguageSelect = (lang) => {
    i18n.locale = lang;
    navigation.replace("SignUpScreen"); // Move to signup screen
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Your Language</Text>

      <TouchableOpacity style={styles.button} onPress={() => handleLanguageSelect("ta")}>
        <Text style={styles.buttonText}>தமிழ் (Tamil)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => handleLanguageSelect("en")}>
        <Text style={styles.buttonText}>English</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1B5E20",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#A5D6A7",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#379237",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginVertical: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    color: "#FFF",
    fontWeight: "bold",
  },
});
