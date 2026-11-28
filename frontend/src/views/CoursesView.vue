<template>
  <div class="courses-view">
    <div v-if="courseStore.error" class="alert-error">{{ courseStore.error }}</div>
    <div v-if="courseStore.successMessage" class="alert-success">{{ courseStore.successMessage }}</div>

    <div class="card">
      <h2>Add New Course</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="form-group">
            <label for="courseId">Course ID</label>
            <input id="courseId" v-model="form.courseId" placeholder="e.g. CIS 3339" required />
          </div>
          <div class="form-group">
            <label for="courseName">Course Name</label>
            <input id="courseName" v-model="form.courseName" placeholder="e.g. Enterprise Applications" required />
          </div>
        </div>
        <div style="margin-top: 1.25rem;">
          <button type="submit" class="btn-primary" :disabled="courseStore.loading">
            {{ courseStore.loading ? 'Adding...' : 'Add Course' }}
          </button>
        </div>
      </form>
    </div>

    <div class="card">
      <h2>All Courses</h2>
      <table v-if="courseStore.courses.length > 0">
        <thead>
          <tr>
            <th>Course ID</th>
            <th>Course Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="course in courseStore.courses" :key="course._id">
            <td><strong>{{ course.courseId }}</strong></td>
            <td>{{ course.courseName }}</td>
            <td>
              <button class="btn-danger" @click="handleDelete(course._id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else style="padding: 2rem 0; text-align: center; color: #64748b;">
        No courses registered yet.
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue';
import { useCourseStore } from '../stores/courseStore';

const courseStore = useCourseStore();

const form = reactive({
  courseId: '',
  courseName: ''
});

onMounted(() => {
  courseStore.fetchCourses();
});

const handleSubmit = async () => {
  const success = await courseStore.addCourse({ ...form });
  if (success) {
    form.courseId = '';
    form.courseName = '';
  }
};

const handleDelete = async (id) => {
  if (confirm('Delete this course? All associated enrollments will be deleted.')) {
    await courseStore.deleteCourse(id);
  }
};
</script>