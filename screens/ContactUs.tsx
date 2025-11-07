import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet,  ScrollView } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Linking } from 'react-native';


const ContactUs: React.FC = () => {
  const openSocial = (url: string) => Linking.openURL(url);
  const openMaps = () => {
    const address = encodeURIComponent('123 Nation Way, Empowerment City, EN 90210');
    const url = `https://www.google.com/maps/search/?api=1&query=${address}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Contact Us</Text>

      {/* Message Form */}
      <Text style={styles.sectionTitle}>Send Us a Message</Text>
      <TextInput style={styles.input} placeholder="Enter your name" />
      <TextInput style={styles.input} placeholder="Enter your email" keyboardType="email-address" />
      <TextInput
        style={[styles.input, styles.messageInput]}
        placeholder="Tell us how we can help you"
        multiline
      />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Send Message</Text>
      </TouchableOpacity>

      {/* Social Media */}
      <Text style={styles.sectionTitle}>Connect With Us</Text>
      <View style={styles.iconRow}>
        <TouchableOpacity onPress={() => openSocial('https://twitter.com')}>
          <Ionicons name="logo-twitter" size={32} color="#1DA1F2" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => openSocial('https://facebook.com')}>
          <Ionicons name="logo-facebook" size={32} color="#4267B2" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => openSocial('https://instagram.com')}>
          <Ionicons name="logo-instagram" size={32} color="#C13584" />
        </TouchableOpacity>
      </View>

      {/* Location */}
      <Text style={styles.sectionTitle}>Our Location</Text>
      <Text style={styles.address}>123 Nation Way, Empowerment City, EN 90210</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -29.8587,
          longitude: 31.0218,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01
        }}
      >
        <Marker
          coordinate={{ latitude: -29.8587, longitude: 31.0218 }}
          title="Empowerment HQ"
          description="123 Nation Way"
        />
      </MapView>
      <TouchableOpacity style={styles.button} onPress={openMaps}>
        <Text style={styles.buttonText}>Get Directions</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#F9F9F9' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16, color: '#2E2E2E' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 8 },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDD'
  },
  messageInput: { height: 100, textAlignVertical: 'top' },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  iconRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 12 },
  address: { fontSize: 14, color: '#555', marginBottom: 8 },
  map: { height: 200, borderRadius: 10, marginBottom: 12 }
});

export default ContactUs;
