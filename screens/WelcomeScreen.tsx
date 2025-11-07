// screens/WelcomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../App';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Dashboard from './DashBoard';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
navigation.navigate('MainTabs');
navigation.navigate('DashBoard');
  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Empowering the Nation</Text>
      <Text style={styles.subtitle}>Cultivating Potential</Text>
      <Text style={styles.message}>Your Partner in National Development</Text>

      <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.primaryText}>Login to your Account</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.secondaryText}>Create a New Account</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#FFFFFF', flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 120, height: 120, marginBottom: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2E2E2E', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 16, textAlign: 'center' },
  message: { fontSize: 14, color: '#4CAF50', marginBottom: 32, textAlign: 'center' },
  primaryButton: { backgroundColor: '#4CAF50', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 8, marginBottom: 12 },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  secondaryButton: { borderColor: '#4CAF50', borderWidth: 1, paddingVertical: 12, paddingHorizontal: 32, borderRadius: 8 },
  secondaryText: { color: '#4CAF50', fontSize: 16, fontWeight: '600' }
});

export default WelcomeScreen;
