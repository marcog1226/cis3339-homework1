<template>
  <div class="enrollments-view">
    <div v-if="enrollmentStore.error" class="alert-error">{{ enrollmentStore.error }}</div>
    <div v-if="enrollmentStore.successMessage" class="alert-success">{{ enrollmentStore.successMessage }}</div>

    <div class="card">
      <h2>Enroll Student in Course</h2>
      <form @submit.prevent="handleEnroll">
        <div class="form-grid">
          <div class="form-group">
            <label for="selectStudent">Select Student</label>
            <select id="selectStudent" v-model="selectedStudentId" required>
              <option value="" disabled>-- Choose a Student --</option>
              <option v-for="student in studentStore.students" :key="student._id" :value="student._id">
                {{ student.studentId }} - {{ student.name }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label for="selectCourse">Select Course</label>
            <select id="selectCourse" v-model="selectedCourseId" required>
              <option value="" disabled>-- Choose a Course --</option>
              <option v-for="course in courseStore.courses" :key="course._id" :value="course._id">
                {{ course.courseId }} - {{ course.courseName }}
              </option>
            </select>
          </div>
        </div>
        <div style="margin-top: 1.25rem;">
          <button type="submit" class="btn-primary" :disabled="enrollmentStore.loading">
            {{ enrollmentStore.loading ? 'Enrolling...' : 'Enroll Student' }}
          </button>
        </div>
      </form>
    </div>

    <div class="card">
      <h2>View Course Roster</h2>
      <div class="form-group" style="max-width: 400px; margin-top: 1rem;">
        <label for="rosterCourse">Select Course to View Enrolled Students</label>
        <select id="rosterCourse" v-model="rosterCourseId" @change="handleRosterChange">
          <option value="" disabled>-- Select Course --</option>
          <option v-for="course in courseStore.courses" :key="course._id" :value="course._id">
            {{ course.courseId }} - {{ course.courseName }}
          </option>
        </select>
      </div>

      <div v-if="rosterCourseId">
        <h3 style="margin-top: 1.5rem; font-size: 1.1rem; color: #334155;">Enrolled Students</h3>
        <table v-if="enrollmentStore.roster.length > 0">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>ZIP Code</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in enrollmentStore.roster" :key="student._id">
              <td>{{ student.studentId }}</td>
              <td>{{ student.name }}</td>
              <td>{{ student.phone }}</td>
              <td>{{ student.zipCode }}</td>
            </tr>
          </tbody>
        </table>
        <div v-else style="padding: 2rem 0; text-align: center; color: #64748b;">
          No students currently enrolled in this course.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useStudentStore } from '../stores/studentStore';
import { useCourseStore } from '../stores/courseStore';
import { useEnrollmentStore } from '../stores/enrollmentStore';

const studentStore = useStudentStore();
const courseStore = useCourseStore();
const enrollmentStore = useEnrollmentStore();

const selectedStudentId = ref('');
const selectedCourseId = ref('');
const rosterCourseId = ref('');

onMounted(() => {
  studentStore.fetchStudents();
  courseStore.fetchCourses();
});

const handleEnroll = async () => {
  const success = await enrollmentStore.enrollStudent(selectedStudentId.value, selectedCourseId.value);
  if (success && rosterCourseId.value === selectedCourseId.value) {
    enrollmentStore.fetchRoster(rosterCourseId.value);
  }
};

const handleRosterChange = () => {
  enrollmentStore.fetchRoster(rosterCourseId.value);
};
</script>