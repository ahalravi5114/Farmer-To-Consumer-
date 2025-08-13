import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import i18n from '../../localization/i18n';

export default function OTPVerificationScreen({ route, navigation }) {
  const [otp, setOtp] = useState('');
  const { phoneNumber, name, email, password } = route.params;

  const verifyOTP = async () => {
    // Replace this with actual API call to verify OTP
    if (otp === '123456') {
      // After successful verification, save user and navigate based on role
      navigation.replace('Home'); // Change this to role-based screen
    } else {
      Alert.alert(i18n.t('invalidOTP'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.t('enterOTP')}</Text>
      <TextInput
        style={styles.input}
        placeholder="123456"
        keyboardType="number-pad"
        maxLength={6}
        onChangeText={setOtp}
      />
      <TouchableOpacity style={styles.button} onPress={verifyOTP}>
        <Text style={styles.buttonText}>{i18n.t('verify')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#E8F5E9' },
  title: { fontSize: 24, marginBottom: 20, color: '#2E7D32', textAlign: 'center', fontWeight: 'bold' },
  input: { backgroundColor: '#fff', marginBottom: 12, padding: 10, borderRadius: 8 },
  button: { backgroundColor: '#388E3C', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
