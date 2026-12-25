
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  // Lấy dữ liệu từ REST API
  const loadCourses = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await fetchCourses();

      setCourses(data);
    } catch (err) {
      setError(err.message || 'Không thể tải dữ liệu!');
    } finally {
      setLoading(false);
    }
  };

  // Tự động tải dữ liệu khi mở ứng dụng
  useEffect(() => {
    loadCourses();
  }, []);

  // Tìm kiếm theo tiêu đề và nội dung
  const filteredCourses = courses.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <View style={styles.container}>

          {/* Tiêu đề */}
          <View style={styles.header}>
            <Text style={styles.heading}>
              DANH SÁCH HỌC LIỆU
            </Text>

            <Text style={styles.subtitle}>
              Dữ liệu được lấy từ REST API
            </Text>
          </View>

          {/* Ô tìm kiếm */}
          <TextInput
            style={styles.search}
            placeholder="Tìm kiếm học liệu..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />

          {/* Trạng thái đang tải */}
          {loading ? (
            <View style={styles.center}>
              <ActivityIndicator
                size="large"
                color="#2563EB"
              />

              <Text style={styles.message}>
                Đang tải dữ liệu...
              </Text>
            </View>

          ) : error ? (

            /* Trạng thái lỗi */
            <View style={styles.center}>
              <Text style={styles.error}>
                Lỗi: {error}
              </Text>

              <Pressable
                style={styles.button}
                onPress={loadCourses}
              >
                <Text style={styles.buttonText}>
                  Thử lại
                </Text>
              </Pressable>
            </View>

          ) : (

            /* Danh sách học liệu */
            <>
              <Text style={styles.count}>
                Tìm thấy {filteredCourses.length} học liệu
              </Text>

              <FlatList
                style={styles.list}
                data={filteredCourses}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <CourseCard course={item} />
                )}
                ListEmptyComponent={
                  <Text style={styles.empty}>
                    Không có kết quả phù hợp!
                  </Text>
                }
                refreshing={loading}
                onRefresh={loadCourses}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
              />

              {/* Nút tải lại */}
              <Pressable
                style={styles.reloadButton}
                onPress={loadCourses}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  Tải lại dữ liệu
                </Text>
              </Pressable>
            </>
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  // Nền toàn màn hình
  screen: {
    flex: 1,
    width: '100%',
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
  },

  // Khung ứng dụng thu nhỏ và căn giữa
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#F1F5F9',
    paddingTop: 15,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#CBD5E1',
  },

  // Khu vực tiêu đề
  header: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1D4ED8',
    marginTop: 10,
  },

  subtitle: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 8,
    marginBottom: 12,
    fontSize: 14,
  },

  // Ô tìm kiếm
  search: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 10,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    fontSize: 14,
    color: '#1E293B',
  },

  // Khu vực loading và lỗi
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  message: {
    marginTop: 12,
    color: '#2563EB',
    fontSize: 14,
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 16,
  },

  // Nút thử lại
  button: {
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },

  // Danh sách
  count: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingBottom: 10,
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#64748B',
    fontSize: 14,
  },

  // Nút tải lại dữ liệu
  reloadButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
