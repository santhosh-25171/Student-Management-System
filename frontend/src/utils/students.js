import { DEPARTMENTS, EMAIL_PATTERN, YEARS } from './constants.js';

export const departmentName = (code) =>
  DEPARTMENTS.find((department) => department.code === code)?.name ?? code;

export const yearLabel = (year) =>
  YEARS.find(({ value }) => value === Number(year))?.label ?? year;

/** Returns an object of { fieldName: message }. An empty object means the form is valid. */
export function validateStudent(student) {
  const errors = {};
  if (!student.registerNumber.trim()) errors.registerNumber = 'Enter the register number';
  if (!student.name.trim()) errors.name = 'Enter the student name';

  if (!student.email.trim()) errors.email = 'Enter the email address';
  else if (!EMAIL_PATTERN.test(student.email.trim()))
    errors.email = 'Enter a valid email, for example name@college.edu';

  if (!student.department) errors.department = 'Select a department';
  if (!student.year) errors.year = 'Select a year';

  if (!student.phone.trim()) errors.phone = 'Enter the phone number';
  else if (!/^\d{10}$/.test(student.phone.trim()))
    errors.phone = 'Enter a 10-digit phone number, digits only';

  return errors;
}

export function filterStudents(students, { search = '', department = '', year = '' }) {
  const term = search.trim().toLowerCase();
  return students.filter(
    (student) =>
      (!term ||
        String(student.name).toLowerCase().includes(term) ||
        String(student.registerNumber).toLowerCase().includes(term)) &&
      (!department || student.department === department) &&
      (!year || String(student.year) === year),
  );
}

export const countByYear = (students) =>
  YEARS.map(({ value, label }) => ({
    key: value,
    label,
    count: students.filter((student) => Number(student.year) === value).length,
  }));

/** Every known department, plus any other department found in the student records. */
export function countByDepartment(students) {
  const codes = new Set([
    ...DEPARTMENTS.map(({ code }) => code),
    ...students.map(({ department }) => department).filter(Boolean),
  ]);
  return [...codes].map((code) => ({
    key: code,
    label: code,
    name: departmentName(code),
    count: students.filter(({ department }) => department === code).length,
  }));
}

/** Newest first by createdAt. Without createdAt, the last records in the list count as newest. */
export const recentStudents = (students, limit = 5) =>
  [...students]
    .reverse()
    .sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))
    .slice(0, limit);
