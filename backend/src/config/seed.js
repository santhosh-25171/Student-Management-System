import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import Student from '../models/Student.js';

const rows = [
  ['Aarav Menon', 'CSE', 1],
  ['Diya Krishnan', 'CSE', 2],
  ['Rahul Verma', 'CSE', 3],
  ['Sneha Iyer', 'CSE', 4],
  ['Karthik Raja', 'CSE', 2],
  ['Fatima Sheikh', 'CSE', 3],
  ['Vikram Nair', 'IT', 1],
  ['Ananya Das', 'IT', 2],
  ['Joel Mathew', 'IT', 3],
  ['Pooja Reddy', 'IT', 3],
  ['Meera Pillai', 'AI&DS', 1],
  ['Arjun Singh', 'AI&DS', 1],
  ['Nisha Gupta', 'AI&DS', 2],
  ['Sanjay Kumar', 'ECE', 2],
  ['Lakshmi Narayan', 'ECE', 3],
  ['Imran Khan', 'ECE', 4],
  ['Divya Bharathi', 'ECE', 1],
  ['Rohan Joshi', 'EEE', 2],
  ['Kavya Suresh', 'EEE', 4],
  ['Manoj Prabhu', 'MECH', 3],
  ['Harish Babu', 'MECH', 2],
  ['Grace Thomas', 'MECH', 4],
  ['Naveen Raj', 'CIVIL', 1],
  ['Swathi Mohan', 'CIVIL', 3],
];

const seedStudents = rows.map(([name, department, year], index) => {
  const number = String(index + 1).padStart(3, '0');
  return {
    registerNumber: `${27 - year}${department.replace('&', '')}${number}`,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    department,
    year,
    phone: `9000000${number}`,
  };
});

async function seedDatabase() {
  try {
    await connectDB();

    const existing = await Student.find({}, { registerNumber: 1, email: 1 }).lean();
    const existingRegNos = new Set(existing.map((s) => s.registerNumber));
    const existingEmails = new Set(existing.map((s) => s.email.toLowerCase()));

    const toInsert = seedStudents.filter(
      (student) =>
        !existingRegNos.has(student.registerNumber) &&
        !existingEmails.has(student.email.toLowerCase()),
    );

    if (toInsert.length > 0) {
      await Student.insertMany(toInsert);
    }

    const total = await Student.countDocuments();
    console.log(
      `Seed complete: inserted ${toInsert.length}, skipped ${seedStudents.length - toInsert.length}, total in DB: ${total}`,
    );
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seedDatabase();
