// API Configuration
// Use your machine's IP address when running on mobile device/simulator
// Use localhost when running on web

const API_BASE_URL = __DEV__
  ? 'http://192.168.1.23:5001'  // Your machine's IP - works for iOS simulator and Android emulator
  : 'https://production-api.com';

export const API_URL = API_BASE_URL;
