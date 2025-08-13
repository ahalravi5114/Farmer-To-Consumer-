import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Splashscreen from './screens/Splashscreen';
import LanguageSelectionScreen from './screens/LanguageSelectionScreen';
import SignUpScreen from './screens/Auth/SignUpScreen';
import OTPVerificationScreen from './screens/Auth/OTPVerificationScreen';
import LoginScreen from './screens/Auth/LoginScreen';
import HomeScreen from './screens/HomeScreen'

export type RootStackParamList = {
  Splashscreen: undefined;
  LanguageSelection: undefined;
  SignUpScreen: undefined;
  OTPVerificationScreen: {
    phoneNumber: string;
    name: string;
    email: string;
    password: string;
  };
  LoginScreen: undefined;
  Home: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splashscreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splashscreen" component={Splashscreen} />
        <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
        <Stack.Screen name="OTPVerificationScreen" component={OTPVerificationScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} /> {/* TEMP SCREEN */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
