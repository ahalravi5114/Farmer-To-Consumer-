import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import i18n from '../../localization/i18n';

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSignUp = () => {
    // Send OTP logic here (API call)
    navigation.navigate('OTPVerificationScreen', {
      phoneNumber,
      name,
      email,
      password,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.t('signup')}</Text>
      <TextInput style={styles.input} placeholder={i18n.t('name')} onChangeText={setName} />
      <TextInput style={styles.input} placeholder={i18n.t('email')} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder={i18n.t('password')} onChangeText={setPassword} secureTextEntry />
      <TextInput style={styles.input} placeholder={i18n.t('phoneNumber')} onChangeText={setPhoneNumber} keyboardType="phone-pad" />

      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>{i18n.t('sendOTP')}</Text>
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
