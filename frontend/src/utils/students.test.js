import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countByDepartment, filterStudents, recentStudents, validateStudent } from './students.js';

const valid = {
  registerNumber: '21CSE001',
  name: 'Asha',
  email: 'asha@example.com',
  department: 'CSE',
  year: '2',
  phone: '9000000001',
};
const students = [
  { ...valid, year: 2 },
  { ...valid, registerNumber: '21IT002', name: 'Ravi', department: 'IT', year: 3 },
];

test('validateStudent accepts a complete student and rejects bad input', () => {
  assert.deepEqual(validateStudent(valid), {});
  const blank = { registerNumber: ' ', name: '', email: '', department: '', year: '', phone: '' };
  assert.deepEqual(Object.keys(validateStudent(blank)).sort(), Object.keys(valid).sort());
  assert.ok(validateStudent({ ...valid, email: 'asha@example' }).email);
  assert.ok(validateStudent({ ...valid, phone: '12345' }).phone);
  assert.ok(validateStudent({ ...valid, phone: '90000abcde' }).phone);
});

test('filterStudents combines search, department and year', () => {
  assert.equal(filterStudents(students, {}).length, 2);
  assert.equal(filterStudents(students, { search: ' rAvI ' })[0].name, 'Ravi');
  assert.equal(filterStudents(students, { search: '21cse' })[0].name, 'Asha');
  assert.equal(filterStudents(students, { department: 'IT', year: '3' }).length, 1);
  assert.equal(filterStudents(students, { department: 'IT', year: '2' }).length, 0);
});

test('countByDepartment keeps departments missing from the fixed list', () => {
  const counts = countByDepartment([...students, { ...valid, department: 'MBA' }]);
  assert.equal(counts.find(({ key }) => key === 'CSE').count, 1);
  assert.equal(counts.find(({ key }) => key === 'MBA').count, 1);
});

test('recentStudents sorts by createdAt, or by list order without it', () => {
  assert.equal(recentStudents(students)[0].name, 'Ravi');
  const dated = [
    { name: 'new', createdAt: '2026-02-01' },
    { name: 'old', createdAt: '2026-01-01' },
  ];
  assert.equal(recentStudents(dated)[0].name, 'new');
});
