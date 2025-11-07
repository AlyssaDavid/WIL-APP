import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';

const courseFees: Record<string, number> = {
  'First Aid': 1500,
  'Sewing': 1500,
  'Landscaping': 1500,
  'Life Skills': 1500,
  'Child Minding': 750,
  'Cooking': 750,
  'Garden Maintenance': 750
};

const FeeCalculator: React.FC = () => {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

  const toggleCourse = (course: string) => {
    setSelectedCourses(prev =>
      prev.includes(course)
        ? prev.filter(c => c !== course)
        : [...prev, course]
    );
  };

  const calculateTotal = (): string => {
    const baseTotal = selectedCourses.reduce(
      (sum, course) => sum + (courseFees[course] || 0),
      0
    );

    let discount = 0;
    if (selectedCourses.length === 2) discount = 0.05;
    else if (selectedCourses.length === 3) discount = 0.10;
    else if (selectedCourses.length > 3) discount = 0.15;

    const discounted = baseTotal * (1 - discount);
    const vat = discounted * 0.15;
    const total = discounted + vat;

    return total.toFixed(2);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Course Fee Calculator</Text>
      <Text style={styles.subtitle}>Select the courses you want to enroll in:</Text>

      {Object.keys(courseFees).map((course: string) => (
        <View key={course} style={styles.courseRow}>
          <Switch
            value={selectedCourses.includes(course)}
            onValueChange={() => toggleCourse(course)}
          />
          <Text style={styles.courseLabel}>
            {course} – R{courseFees[course]}
          </Text>
        </View>
      ))}

      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>Total Quoted Fee (incl. VAT):</Text>
        <Text style={styles.totalAmount}>R{calculateTotal()}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F9F9F9'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E2E2E',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 16
  },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8
  },
  courseLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333'
  },
  summaryBox: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#E0F7E9',
    borderRadius: 8
  },
  summaryText: {
    fontSize: 16,
    color: '#2A7',
    marginBottom: 4
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2A7'
  }
});

export default FeeCalculator;
