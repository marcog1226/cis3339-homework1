<template>
  <div class="students-view">
    <div v-if="studentStore.error" class="alert-error">{{ studentStore.error }}</div>
    <div v-if="studentStore.successMessage" class="alert-success">{{ studentStore.successMessage }}</div>

    <div class="card">
      <h2>Add New Student</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="form-group">
            <label for="studentId">Student ID</label>
            <input id="studentId" v-model="form.studentId" placeholder="e.g. 1001" required />
          </div>
          <div class="form-group">
            <label for="name">Full Name</label>
            <input id="name" v-model="form.name" placeholder="e.g. John" required />
          </div>
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input id="phone" v-model="form.phone" placeholder="e.g. 555-1234" required />
          </div>
          <div class="form-group">
            <label for="zipCode">ZIP Code</label>
            <input id="zipCode" v-model="form.zipCode" placeholder="e.g. 77001" required />
          </div>
        </div>
        <div style="margin-top: 1.25rem;">
          <button type="submit" class="btn-primary" :disabled="studentStore.loading">
            {{ studentStore.loading ? 'Adding...' : 'Add Student' }}
          </button>
        </div>
      </form>
    </div>

    <div class="card">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <h2>Existing Students</h2>
        <div style="display: flex; gap: 0.5rem;">
          <input v-model="searchQuery" placeholder="Search by name or ID..." @input="handleSearch" />
        </div>
      </div>

      <div v-if="studentStore.loading && studentStore.students.length === 0" style="padding: 2rem 0; text-align: center;">
        Loading students...
      </div>

      <table v-else-if="studentStore.students.length > 0">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>ZIP Code</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in studentStore.students" :key="student._id">
            <td>{{ student.studentId }}</td>
            <td>{{ student.name }}</td>
            <td>{{ student.phone }}</td>
            <td>{{ student.zipCode }}</td>
            <td>
              <button class="btn-danger" @click="handleDelete(student._id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-else style="padding: 2rem 0; text-align: center; color: #64748b;">
        No students found.
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import { useStudentStore } from '../stores/studentStore';

const studentStore = useStudentStore();
const searchQuery = ref('');

const form = reactive({
  studentId: '',
  name: '',
  phone: '',
  zipCode: ''
});

onMounted(() => {
  studentStore.fetchStudents();
});

const handleSearch = () => {
  studentStore.fetchStudents(searchQuery.value);
};

const handleSubmit = async () => {
  const success = await studentStore.addStudent({ ...form });
  if (success) {
    form.studentId = '';
    form.name = '';
    form.phone = '';
    form.zipCode = '';
  }
};

const handleDelete = async (id) => {
  if (confirm('Delete this student? This will also remove their enrollments.')) {
    await studentStore.deleteStudent(id);
  }
};
</script>