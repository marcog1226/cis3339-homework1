import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api';

export const useEnrollmentStore = defineStore('enrollment', () => {
  const roster = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const successMessage = ref('');

  const enrollStudent = async (studentId, courseId) => {
    loading.value = true;
    error.value = null;
    successMessage.value = '';
    try {
      await api.post('/enrollments', { studentId, courseId });
      successMessage.value = 'Enrollment completed successfully.';
      return true;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to enroll student';
      return false;
    } finally {
      loading.value = false;
    }
  };

  const fetchRoster = async (courseId) => {
    if (!courseId) {
      roster.value = [];
      return;
    }
    loading.value = true;
    error.value = null;
    try {
      const response = await api.get(`/enrollments/course/${courseId}`);
      roster.value = response.data;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to load roster';
    } finally {
      loading.value = false;
    }
  };

  return {
    roster,
    loading,
    error,
    successMessage,
    enrollStudent,
    fetchRoster
  };
});