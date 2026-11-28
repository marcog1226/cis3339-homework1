import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '../api';

export const useStudentStore = defineStore('student', () => {
  const students = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const successMessage = ref('');

  const fetchStudents = async (query = '') => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.get(`/students${query ? `?q=${encodeURIComponent(query)}` : ''}`);
      students.value = response.data;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to fetch students';
    } finally {
      loading.value = false;
    }
  };

  const addStudent = async (studentData) => {
    loading.value = true;
    error.value = null;
    successMessage.value = '';
    try {
      const response = await api.post('/students', studentData);
      students.value.push(response.data);
      successMessage.value = `Student ${response.data.name} added successfully.`;
      return true;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to add student';
      return false;
    } finally {
      loading.value = false;
    }
  };

  const deleteStudent = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      await api.delete(`/students/${id}`);
      students.value = students.value.filter((s) => s._id !== id);
      successMessage.value = 'Student removed successfully.';
      return true;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to delete student';
      return false;
    } finally {
      loading.value = false;
    }
  };

  return {
    students,
    loading,
    error,
    successMessage,
    fetchStudents,
    addStudent,
    deleteStudent
  };
});