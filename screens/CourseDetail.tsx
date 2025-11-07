// screens/CourseDetail.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../App';

type DetailRoute = RouteProp<RootStackParamList, 'CourseDetail'>;

const CourseDetail: React.FC<{ route: DetailRoute }> = ({ route }) => {
  const { title, fee, purpose, content, duration } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>Duration: {duration === 'six-month' ? 'Six-month' : 'Six-week'}</Text>
      <Text style={styles.meta}>Fee: R{fee}</Text>
      <Text style={styles.sectionTitle}>Purpose</Text>
      <Text style={styles.body}>{purpose}</Text>
      <Text style={styles.sectionTitle}>Content</Text>
      {content.map((item, idx) => (
        <Text key={idx} style={styles.listItem}>• {item}</Text>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#FFFFFF' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2E2E2E', marginBottom: 8 },
  meta: { fontSize: 14, color: '#555', marginBottom: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 8, color: '#333' },
  body: { fontSize: 14, color: '#444', lineHeight: 20 },
  listItem: { fontSize: 14, color: '#444', marginBottom: 6 }
});

export default CourseDetail;
