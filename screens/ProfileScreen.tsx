import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen: React.FC = () => {
  const [name, setName] = useState('Citizen');
  const [email, setEmail] = useState('');
  const [goalsAchieved, setGoalsAchieved] = useState(3);
  const [totalGoals, setTotalGoals] = useState(5);

  const achievements = [
    { id: '1', title: 'Completed Community Outreach Program', date: '2 hours ago' },
    { id: '2', title: 'Updated Identity Verification', date: 'Yesterday' },
    { id: '3', title: 'Submitted Partnership Proposal', date: '3 days ago' }
  ];

  useEffect(() => {
    const loadUserData = async () => {
      const storedName = await AsyncStorage.getItem('userName');
      const storedEmail = await AsyncStorage.getItem('userEmail');
      if (storedName) setName(storedName);
      if (storedEmail) setEmail(storedEmail);
    };
    loadUserData();
  }, []);

  const progressPercent = (goalsAchieved / totalGoals) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{name}</Text>
      <Text style={styles.label}>Email</Text>
      <Text style={styles.value}>{email}</Text>

      {/* Progress Report */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress Report</Text>
        <Text style={styles.sectionText}>
          {goalsAchieved} of {totalGoals} Goals Achieved
        </Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
        </View>
        <Text style={styles.encouragement}>You're making great strides!</Text>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Achievements</Text>
        <FlatList
          data={achievements}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Text style={styles.achievementItem}>• {item.title} ({item.date})</Text>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#FFFFFF' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#2E2E2E', marginBottom: 16 },
  label: { fontSize: 14, color: '#555', fontWeight: '600' },
  value: { fontSize: 16, color: '#2E2E2E', marginBottom: 12 },
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  sectionText: { fontSize: 15, color: '#333' },
  encouragement: { fontSize: 14, color: '#4CAF50', marginTop: 6 },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    marginTop: 8,
    marginBottom: 4
  },
  progressBarFill: {
    height: 12,
    backgroundColor: '#4CAF50',
    borderRadius: 6
  },
  achievementItem: { fontSize: 14, color: '#555', marginVertical: 2 }
});

export default ProfileScreen;
