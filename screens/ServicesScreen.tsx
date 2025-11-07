import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

type Service = {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  details: string;
};

const services: Service[] = [
  {
    id: '1',
    title: 'Community Development',
    description: 'Empowering local communities and fostering vibrant, self-sustaining communities.',
    buttonLabel: 'Learn More',
    details: 'We offer workshops, mentorship, and funding support for grassroots initiatives.'
  },
  {
    id: '2',
    title: 'Skills Training Programs',
    description: 'Providing accessible vocational training to equip individuals with in-demand skills.',
    buttonLabel: 'Explore Courses',
    details: 'Courses include sewing, landscaping, first aid, and digital literacy.'
  },
  {
    id: '3',
    title: 'Health & Wellness Initiatives',
    description: 'Promoting holistic well-being through health education and accessible wellness resources.',
    buttonLabel: 'View Programs',
    details: 'Includes nutrition workshops, mental health support, and fitness sessions.'
  },
  {
    id: '4',
    title: 'Environmental Conservation',
    description: 'Protecting and restoring our natural environment for future generations.',
    buttonLabel: 'Join Efforts',
    details: 'Volunteer cleanups, tree planting, and eco-education programs.'
  },
  {
    id: '5',
    title: 'Small Business Support',
    description: 'Nurturing economic growth by providing resources and mentorship for local entrepreneurs.',
    buttonLabel: 'Get Support',
    details: 'Access to microloans, business coaching, and networking events.'
  }
];

const ServicesScreen: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpanded(prev => (prev === id ? null : id));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Our Services</Text>
      {services.map(service => (
        <View key={service.id} style={[styles.card, service.id === '5' && styles.highlighted]}>
          <Text style={styles.cardTitle}>{service.title}</Text>
          <Text style={styles.cardDescription}>{service.description}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => toggleExpand(service.id)}
          >
            <Text style={styles.buttonText}>{service.buttonLabel}</Text>
          </TouchableOpacity>
          {expanded === service.id && (
            <View style={styles.detailsBox}>
              <Text style={styles.detailsText}>{service.details}</Text>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#F9F9F9' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, color: '#2E2E2E' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    elevation: 2
  },
  highlighted: {
    borderWidth: 2,
    borderColor: '#9C27B0'
  },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  cardDescription: { fontSize: 14, color: '#555', marginBottom: 10 },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '500' },
  detailsBox: {
    marginTop: 12,
    backgroundColor: '#E8F5E9',
    padding: 10,
    borderRadius: 6
  },
  detailsText: { fontSize: 14, color: '#2E7D32' }
});

export default ServicesScreen;
