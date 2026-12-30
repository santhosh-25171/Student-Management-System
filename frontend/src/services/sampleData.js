// TEMPORARY SAMPLE DATA - not real students.
// Used only when VITE_USE_SAMPLE_DATA=true. Changes are kept in memory and lost on refresh.
// Delete this file when the backend is ready.
import { AxiosError } from 'axios';

const rows = [
  ['Aarav Menon', 'CSE', 1], ['Diya Krishnan', 'CSE', 2], ['Rahul Verma', 'CSE', 3],
  ['Sneha Iyer', 'CSE', 4], ['Karthik Raja', 'CSE', 2], ['Fatima Sheikh', 'CSE', 3],
  ['Vikram Nair', 'IT', 1], ['Ananya Das', 'IT', 2], ['Joel Mathew', 'IT', 3],
  ['Pooja Reddy', 'IT', 3], ['Meera Pillai', 'AI&DS', 1], ['Arjun Singh', 'AI&DS', 1],
  ['Nisha Gupta', 'AI&DS', 2], ['Sanjay Kumar', 'ECE', 2], ['Lakshmi Narayan', 'ECE', 3],
  ['Imran Khan', 'ECE', 4], ['Divya Bharathi', 'ECE', 1], ['Rohan Joshi', 'EEE', 2],
  ['Kavya Suresh', 'EEE', 4], ['Manoj Prabhu', 'MECH', 3], ['Harish Babu', 'MECH', 2],
  ['Grace Thomas', 'MECH', 4], ['Naveen Raj', 'CIVIL', 1], ['Swathi Mohan', 'CIVIL', 3],
];

let students = rows.map(([name, department, year], index) => {
  const number = String(index + 1).padStart(3, '0');
  return {
    _id: `sample-${number}`,
    registerNumber: `${27 - year}${department.replace('&', '')}${number}`,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    department,
    year,
    phone: `9000000${number}`,
  };
});
let nextId = students.length + 1;

/** Axios adapter that answers the /students endpoints from the array above. */
export async function sampleAdapter(config) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const id = config.url.split('/')[2];
  const body = config.data ? JSON.parse(config.data) : null;
  const reply = (status, data) => ({ status, statusText: '', data, headers: {}, config });
  const fail = (status, message) => {
    throw new AxiosError(message, undefined, config, null, reply(status, { message }));
  };

  const existing = students.find((student) => student._id === id);
  if (id && !existing) fail(404, 'Student not found.');
  if (body && students.some((s) => s._id !== id && s.registerNumber === body.registerNumber))
    fail(409, `Register number ${body.registerNumber} already exists.`);

  switch (config.method) {
    case 'post': {
      const created = { ...body, _id: `sample-${nextId++}` };
      students = [...students, created];
      return reply(201, created);
    }
    case 'put': {
      const updated = { ...existing, ...body };
      students = students.map((student) => (student === existing ? updated : student));
      return reply(200, updated);
    }
    case 'delete':
      students = students.filter((student) => student !== existing);
      return reply(200, { message: 'Student deleted.' });
    default:
      return reply(200, id ? existing : students);
  }
}
