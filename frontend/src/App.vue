<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-inner">
        <h1>Student Management System</h1>
        <nav class="nav-links">
          <router-link to="/students" class="nav-btn">Students</router-link>
          <router-link to="/courses" class="nav-btn">Courses</router-link>
          <router-link to="/enrollments" class="nav-btn">Enrollments</router-link>
        </nav>
      </div>
    </header>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<style>
:root {
  --primary: #1e3a8a;
  --primary-hover: #1d4ed8;
  --danger: #dc2626;
  --danger-hover: #b91c1c;
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --border: #e2e8f0;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
body {
  background-color: var(--bg);
  color: var(--text);
}
.app-header {
  background-color: var(--primary);
  color: #fff;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.header-inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.nav-links {
  display: flex;
  gap: 1rem;
}
.nav-btn {
  color: #bfdbfe;
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.nav-btn:hover,
.nav-btn.router-link-active {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.15);
}
.main-content {
  max-width: 1100px;
  margin: 2rem auto;
  padding: 0 1rem;
}
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #475569;
}
input, select {
  padding: 0.6rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 0.95rem;
}
button {
  cursor: pointer;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  font-weight: 600;
  border: none;
  transition: background 0.2s;
}
.btn-primary {
  background-color: var(--primary);
  color: #fff;
}
.btn-primary:hover {
  background-color: var(--primary-hover);
}
.btn-danger {
  background-color: var(--danger);
  color: #fff;
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
}
.btn-danger:hover {
  background-color: var(--danger-hover);
}
.alert-error {
  background-color: #fee2e2;
  color: #991b1b;
  padding: 0.75rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}
.alert-success {
  background-color: #dcfce7;
  color: #166534;
  padding: 0.75rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}
th, td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
}
th {
  background-color: #f1f5f9;
  font-weight: 600;
}
</style>