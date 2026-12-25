
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {course.title}
      </Text>

      <Text style={styles.description}>
        {course.body}
      </Text>

      <Text style={styles.id}>
        Mã học liệu: {course.id}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    borderRadius: 12,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 21,
  },
  id: {
    marginTop: 10,
    fontSize: 12,
    color: '#888888',
  },
});
