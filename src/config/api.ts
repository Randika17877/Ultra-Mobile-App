
import { Platform } from 'react-native';

const API_HOST = Platform.select({
  android: 'http://10.0.2.2:3000',
  ios: 'http://localhost:3000',
  default: 'http://localhost:3000',
});

export const API_BASE_URL = `${API_HOST}/api/v1`;
