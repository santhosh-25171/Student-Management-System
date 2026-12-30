import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const USING_SAMPLE_DATA = import.meta.env.VITE_USE_SAMPLE_DATA === 'true';

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

// TEMPORARY: remove this block and sampleData.js once the backend is ready.
if (USING_SAMPLE_DATA) {
  api.defaults.adapter = async (config) =>
    (await import('./sampleData.js')).sampleAdapter(config);
}

// Every failed request rejects with an Error whose message can be shown to the user.
api.interceptors.response.use(undefined, (error) => {
  const message =
    error.response?.data?.message ??
    (error.response
      ? `The server returned an error (${error.response.status}).`
      : `Cannot reach the server at ${API_URL}. Check that the backend is running.`);
  return Promise.reject(new Error(message));
});

// MongoDB sends `_id`; the rest of the app uses `id`.
function toStudent(data) {
  if (!data || typeof data !== 'object') throw new Error('Student not found.');
  return { ...data, id: data._id ?? data.id };
}

const studentUrl = (id) => `/students/${encodeURIComponent(id)}`;

export async function getStudents() {
  const { data } = await api.get('/students');
  if (!Array.isArray(data)) throw new Error('The server did not return a list of students.');
  return data.map(toStudent);
}

export async function getStudentById(id) {
  const { data } = await api.get(studentUrl(id));
  return toStudent(data);
}

export const createStudent = (student) => api.post('/students', student);

export const updateStudent = (id, student) => api.put(studentUrl(id), student);

export const deleteStudent = (id) => api.delete(studentUrl(id));
