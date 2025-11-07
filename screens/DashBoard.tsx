import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../App'; // Update path if needed

type Nav = BottomTabNavigationProp<TabParamList, 'Dashboard'>;

const Dashboard: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const [name, setName] = useState('Citizen');
  const [email, setEmail] = useState('');
  const [goalsAchieved, setGoalsAchieved] = useState(3);
  const [totalGoals, setTotalGoals] = useState(5);

  const recentActivity = [
    { id: '1', text: "Successfully completed 'Community Outreach' program.", time: '2 hours ago' },
    { id: '2', text: 'Identity verification updated.', time: 'Yesterday' },
    { id: '3', text: 'New partnership proposal submitted.', time: '3 days ago' }
  ];

  const weeklyEngagement = {
    Tue: 'Medium',
    Wed: 'High',
    Thu: 'High',
    Fri: 'High',
    Sat: 'Medium',
    Sun: 'Medium'
  };

  useEffect(() => {
    const loadUserData = async () => {
      const storedName = await AsyncStorage.getItem('userName');
      const storedEmail = await AsyncStorage.getItem('userEmail');
      if (storedName) setName(storedName);
      if (storedEmail) setEmail(storedEmail);
    };
    loadUserData();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Welcome, Citizen! Your journey to a stronger nation starts here.</Text>
      <Text style={styles.userInfo}>{name} – Ready for a productive day!</Text>

      {/* Profile Button */}
      <TouchableOpacity
        style={styles.outlineButton}
        onPress={() => navigation.navigate('Profile')}
      >
        <Text style={styles.outlineText}>View My Profile</Text>
      </TouchableOpacity>

      {/* Navigation Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Services')}
        >
          <Text style={styles.primaryText}>View Services</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Contact')}
        >
          <Text style={styles.secondaryText}>Contact Support</Text>
        </TouchableOpacity>
      </View>

      {/* Goals Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Goals</Text>
        <Text style={styles.sectionText}>
          {goalsAchieved} of {totalGoals} Goals Achieved
        </Text>
        <Text style={styles.encouragement}>Keep up the great work!</Text>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {recentActivity.map(item => (
          <Text key={item.id} style={styles.activityItem}>
            • {item.text} ({item.time})
          </Text>
        ))}
      </View>

      {/* Weekly Engagement */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Engagement</Text>
        <View style={styles.barChart}>
          {Object.entries(weeklyEngagement).map(([day, level]) => (
            <View key={day} style={styles.barItem}>
              <Text style={styles.barLabel}>{day}</Text>
              <View
                style={[
                  styles.bar,
                  level === 'High' ? styles.barHigh : styles.barMedium
                ]}
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F9F9F9' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2E2E2E', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 4 },
  userInfo: { fontSize: 14, color: '#777', marginBottom: 16 },
  outlineButton: {
    borderColor: '#4CAF50',
    borderWidth: 2,
    padding: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16
  },
  outlineText: { color: '#4CAF50', fontSize: 16 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  primaryButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 8
  },
  primaryText: { color: '#fff', fontSize: 16, textAlign: 'center' },
  secondaryButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8
  },
  secondaryText: { color: '#fff', fontSize: 16, textAlign: 'center' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  sectionText: { fontSize: 15, color: '#333' },
  encouragement: { fontSize: 14, color: '#4CAF50', marginTop: 4 },
  activityItem: { fontSize: 14, color: '#555', marginVertical: 2 },
  barChart: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  barItem: { alignItems: 'center' },
  barLabel: { fontSize: 12, color: '#333', marginBottom: 4 },
  bar: { width: 20, borderRadius: 4 },
  barHigh: { height: 60, backgroundColor: '#4CAF50' },
  barMedium: { height: 30, backgroundColor: '#FFC107' }
});

export default Dashboard;
