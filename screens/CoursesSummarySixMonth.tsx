// screens/CoursesSummarySixMonth.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { sixMonthCourses } from '../data/courses';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../App';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Nav = NativeStackNavigationProp<RootStackParamList, 'CoursesSixMonth'>;

const CoursesSummarySixMonth: React.FC = () => {
  const navigation = useNavigation<Nav>();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Six-month courses</Text>
      {sixMonthCourses.map(c => (
        <View key={c.title} style={styles.item}>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemTitle}>{c.title}</Text>
            <Text style={styles.fee}>Fee: R{c.fee}</Text>
          </View>
          <TouchableOpacity
            style={styles.cta}
            onPress={() =>
              navigation.navigate('CourseDetail', {
                title: c.title,
                fee: c.fee,
                purpose: c.purpose,
                content: c.content,
                duration: c.duration
              })
            }
          >
            <Text style={styles.ctaText}>View details</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#FFFFFF' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2E2E2E', marginBottom: 16 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  fee: { fontSize: 14, color: '#555', marginTop: 4 },
  cta: { backgroundColor: '#4CAF50', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  ctaText: { color: '#FFF', fontWeight: '600' }
});

export default CoursesSummarySixMonth;
