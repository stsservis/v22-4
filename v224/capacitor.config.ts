
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.v22.app',
  appName: 'STS Servis Takip',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    StatusBar: {
      style: 'Dark',
      overlaysWebView: false
    }
  },
  android: {
    allowMixedContent: true
  }
};

export default config;