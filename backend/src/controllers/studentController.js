import mongoose from 'mongoose';
import Student from '../models/Student.js';

const ALLOWED_FIELDS = ['registerNumber', 'name', 'email', 'department', 'year', 'phone'];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function extractStudentData(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createHttpError(400, 'Request body must be a JSON object');
  }

  const data = {};

  for (const field of ALLOWED_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(body, field) || body[field] === undefined) {
      continue;
    }

    if (field === 'year') {
      const rawYear = body.year;
      if (rawYear === '' || rawYear === null || typeof rawYear === 'boolean') {
        throw createHttpError(400, 'Year must be a whole number between 1 and 4');
      }
      const parsedYear = Number(rawYear);
      if (!Number.isFinite(parsedYear)) {
        throw createHttpError(400, 'Year must be a whole number between 1 and 4');
      }
      data.year = parsedYear;
    } else {
      data[field] = body[field];
    }
  }

  return data;
}

function ensureValidObjectId(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid student ID' });
    return false;
  }
  return true;
}

// GET /api/students
export async function getAllStudents(req, res, next) {
  try {
    const filter = {};
    const { search, department, year } = req.query;

    if (typeof search === 'string' && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: regex }, { registerNumber: regex }];
    }

    if (typeof department === 'string' && department.trim()) {
      filter.department = department.trim();
    }

    if (typeof year === 'string' && year.trim()) {
      const parsedYear = Number(year.trim());
      if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > 4) {
        return res.status(400).json({
          message: 'Year filter must be a whole number between 1 and 4',
        });
      }
      filter.year = parsedYear;
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
}

// GET /api/students/:id
export async function getStudentById(req, res, next) {
  try {
    const { id } = req.params;
    if (!ensureValidObjectId(id, res)) return;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
}

// POST /api/students
export async function createStudent(req, res, next) {
  try {
    const payload = extractStudentData(req.body);
    const student = await Student.create(payload);
    return res.status(201).json(student);
  } catch (error) {
    return next(error);
  }
}

// PUT /api/students/:id
export async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!ensureValidObjectId(id, res)) return;

    const updates = extractStudentData(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'Provide at least one student field to update',
      });
    }

    const student = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json(student);
  } catch (error) {
    return next(error);
  }
}

// DELETE /api/students/:id
export async function deleteStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!ensureValidObjectId(id, res)) return;

    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    return next(error);
  }
}
