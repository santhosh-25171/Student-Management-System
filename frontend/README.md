# Student Management System: Frontend

React, Vite, Bootstrap 5, React Router, Axios and Lucide icons.

## Run

Needs Node.js 22.12 or newer.

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173. `npm run build` makes a production build and `npm test` runs the unit tests.

## Settings in `.env`

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL. Default: `http://localhost:5000/api` |
| `VITE_USE_SAMPLE_DATA` | `true` runs the UI on temporary sample students, without a backend. Use `false` with the real backend. |

Restart `npm run dev` after changing `.env`.

## What the backend must provide

All requests are in `src/services/studentService.js`.

| Request | Expected response |
|---|---|
| `GET /students` | A JSON array of students, not wrapped in another object |
| `GET /students/:id` | One student, or status 404 |
| `POST /students` | Any 2xx status |
| `PUT /students/:id` | Any 2xx status |
| `DELETE /students/:id` | Any 2xx status |

```json
{
  "_id": "665f1c...",
  "registerNumber": "25CSE001",
  "name": "Student Name",
  "email": "name@college.edu",
  "department": "CSE",
  "year": 2,
  "phone": "9000000001",
  "createdAt": "2026-01-15T09:30:00.000Z"
}
```

- `year` is a number from 1 to 4. `phone` is a string of 10 digits.
- `department` is one of the codes in `src/utils/constants.js`.
- `createdAt` is optional. It orders "Recent Students" on the dashboard.
- For errors, send a 4xx or 5xx status with `{ "message": "..." }`. The user sees that message.
- Allow CORS from `http://localhost:5173`.

## Waiting for the backend

- **Student records:** need the API above. Until then, use `VITE_USE_SAMPLE_DATA=true`. When the backend is ready, delete `src/services/sampleData.js` and its block in `studentService.js`.
- **Departments:** a fixed list in `src/utils/constants.js`, because the API has no departments endpoint.
- **Profile and preferences:** stored in the browser only. There is no login.
