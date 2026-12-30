# MongoDB Setup & Schema

This project stores student records in MongoDB using Mongoose (`backend/src/config/db.js` and `backend/src/models/Student.js`).

## Database Details

- **Database name:** `student_management`
- **Collection:** `students`
- **Default URI:** `mongodb://127.0.0.1:27017/student_management`

MongoDB creates the database and collection automatically on the first insert (or when you run `npm run seed`).

## `students` Collection Schema

| Field | Type | Rules |
|---|---|---|
| `registerNumber` | `String` | Required, trimmed, unique |
| `name` | `String` | Required, trimmed |
| `email` | `String` | Required, trimmed, lowercased, unique, valid email format |
| `department` | `String` | Required, trimmed (e.g. `CSE`, `IT`, `AI&DS`, `ECE`, `EEE`, `MECH`, `CIVIL`) |
| `year` | `Number` | Required, integer from `1` to `4` |
| `phone` | `String` | Required, trimmed, 10 digits only |
| `createdAt` | `Date` | Added automatically (`timestamps: true`) |
| `updatedAt` | `Date` | Added automatically (`timestamps: true`) |

### Indexes

- `_id` (default primary key)
- `registerNumber_1` (unique)
- `email_1` (unique)

## Setup Options

Configure `MONGO_URI` inside `backend/.env` (copy from `backend/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
CLIENT_URL=http://localhost:5173
```

### Option A: Local MongoDB Community Server
1. Install MongoDB Community Server and start the MongoDB service.
2. Connect MongoDB Compass to `mongodb://127.0.0.1:27017`.

### Option B: Docker
With Docker Desktop running:

```bash
docker run -d --name sms-mongodb -p 27017:27017 -v sms_mongo_data:/data/db mongo:7
```

### Option C: MongoDB Atlas (Cloud)
1. Create a free cluster on MongoDB Atlas and allow your IP.
2. Copy the connection string and set it in `backend/.env` with `/student_management` as the database name:

```env
MONGO_URI=mongodb+srv://<user>:<password>@<cluster-url>/student_management?retryWrites=true&w=majority
```

## Seed Sample Data

To insert the 24 sample students (matching the frontend's temporary sample data):

```bash
cd backend
npm install
npm run seed
```

`seed.js` is safe to run multiple times — it skips records whose `registerNumber` or `email` already exists.

## Verify Data

Using `mongosh`:

```javascript
use student_management
db.students.countDocuments()
db.students.find().limit(5).pretty()
db.students.getIndexes()
```

Or open `mongodb://127.0.0.1:27017` in **MongoDB Compass** and inspect `student_management` → `students`.

## Troubleshooting

- **`MONGO_URI is not defined`**: Make sure `backend/.env` exists (copy `backend/.env.example`).
- **`ECONNREFUSED 127.0.0.1:27017`**: MongoDB service or Docker container isn't running.
- **Duplicate key error (`E11000`)**: A student with that `registerNumber` or `email` already exists.
