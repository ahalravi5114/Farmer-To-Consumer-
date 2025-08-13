import * as Localization from 'expo-localization';
import i18n from 'i18n-js';

i18n.fallbacks = true;
i18n.locale = Localization.locale || 'en';

i18n.translations = {
  en: {
    chooseLanguage: 'Choose your language',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    phoneNumber: 'Phone Number',
    signUp: 'Sign Up',
    login: 'Login',
    enterOtp: 'Enter OTP',
    verify: 'Verify',
    sendOTP: 'Send OTP',
    invalidOTP: 'Invalid OTP. Please try again.',
  },
  ta: {
    chooseLanguage: 'உங்கள் மொழியை தேர்வுசெய்யுங்கள்',
    name: 'பெயர்',
    email: 'மின்னஞ்சல்',
    password: 'கடவுச்சொல்',
    phoneNumber: 'தொலைபேசி எண்',
    signUp: 'பதிவு செய்யவும்',
    login: 'உள்நுழை',
    enterOtp: 'OTP ஐ உள்ளிடவும்',
    verify: 'சரிபார்க்கவும்',
    sendOTP: 'OTP அனுப்பவும்',
    invalidOTP: 'தவறான OTP. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
  }
};

export default i18n;
