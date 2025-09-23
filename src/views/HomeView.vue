<script setup>
// Import onMounted, which is a "lifecycle hook" that runs when the component is first loaded.
import { ref, onMounted } from 'vue'

// The URL of our backend API
const API_URL = 'http://127.0.0.1:8000'

// --- Reactive Data ---
const sectionNumber = ref(null)
const contractorType = ref('')
const objective = ref('')

// The logEntries array will now start empty.
const logEntries = ref([])

// --- Functions ---

// This function will fetch all logs from the backend.
const fetchLogs = async () => {
  try {
    const response = await fetch(`${API_URL}/logs/`)
    if (!response.ok) throw new Error('Failed to fetch logs')
    logEntries.value = await response.json()
  } catch (error) {
    console.error('Error fetching logs:', error)
  }
}

// The handleSubmit function now sends data to the backend.
const handleSubmit = async () => {
  const newLog = {
    section_number: sectionNumber.value,
    contractor_type: contractorType.value,
    objective: objective.value
  }

  try {
    const response = await fetch(`${API_URL}/logs/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLog)
    })
    if (!response.ok) throw new Error('Failed to create log')

    // Clear the form fields after successful submission
    sectionNumber.value = null
    contractorType.value = ''
    objective.value = ''

    // Refresh the list of logs to show the new one
    await fetchLogs()
  } catch (error) {
    console.error('Error creating log:', error)
  }
}

// onMounted() ensures that we fetch the logs as soon as the page is ready.
onMounted(() => {
  fetchLogs()
})
</script>

<template>
  <main class="container">
    <h1>LogIt Field Data</h1>
    <form @submit.prevent="handleSubmit" class="log-form">
      </form>
    <div class="divider"></div>
    <h2>Existing Logs</h2>
    <ul class="log-list">
      <li v-for="log in logEntries" :key="log.id">
        <strong>Section {{ log.section_number }} ({{ log.contractor_type }}):</strong>
        <span>{{ log.objective }}</span>
      </li>
    </ul>
  </main>
</template>

<style scoped>
/* Basic, high-contrast styles for visibility */
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 1rem;
  color: #000;
  background-color: #fff;
}

.log-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
  padding: 1.5rem;
  border: 2px solid #000;
  border-radius: 8px;
  background-color: #f8f8f8;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #000;
}

input, textarea {
  padding: 0.75rem;
  background-color: #fff;
  border: 2px solid #000;
  color: #000;
  border-radius: 4px;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #0066cc;
  box-shadow: 0 0 0 2px #0066cc;
}

button {
  padding: 0.75rem;
  background-color: #0066cc;
  color: white;
  border: 2px solid #000;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
}

button:hover {
  background-color: #0052a3;
}

button:active {
  background-color: #003d7a;
}

.divider {
  height: 2px;
  background-color: #000;
  margin: 2rem 0;
}

.log-list {
  list-style-type: none;
  padding: 0;
}

.log-list li {
  background-color: #f0f0f0;
  padding: 1rem;
  border: 1px solid #000;
  border-bottom: 2px solid #000;
  display: flex;
  flex-direction: column;
  margin-bottom: 0.5rem;
}

h1, h2 {
  color: #000;
}
</style>
