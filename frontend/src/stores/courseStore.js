import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api';

export const useCourseStore = defineStore('course', () => {
  const courses = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const successMessage = ref('');

  const fetchCourses = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.get('/courses');
      courses.value = response.data;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to load courses';
    } finally {
      loading.value = false;
    }
  };

  const addCourse = async (courseData) => {
    loading.value = true;
    error.value = null;
    successMessage.value = '';
    try {
      const response = await api.post('/courses', courseData);
      courses.value.push(response.data);
      successMessage.value = `Course ${response.data.courseId} added successfully.`;
      return true;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to add course';
      return false;
    } finally {
      loading.value = false;
    }
  };

  const deleteCourse = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      await api.delete(`/courses/${id}`);
      courses.value = courses.value.filter((c) => c._id !== id);
      successMessage.value = 'Course removed successfully.';
      return true;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to delete course';
      return false;
    } finally {
      loading.value = false;
    }
  };

  return {
    courses,
    loading,
    error,
    successMessage,
    fetchCourses,
    addCourse,
    deleteCourse
  };
});