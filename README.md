# Student-Management-System
Objective  Develop a web application that allows an administrator to manage student information through a dashboard.

# Student Management System

A web-based Student Management System developed using React.js, Node.js, Express.js and MongoDB. The application helps college administrators manage student information through a simple and user-friendly interface.

## Project Overview

The Student Management System is designed to simplify student record management in colleges.

Administrators can add, view, update, delete, search and filter student records. The application uses MongoDB to store student information and a React frontend to interact with the backend REST APIs.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| HTML5 | Web page structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive UI |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database integration |
| Axios | API communication |
| Git & GitHub | Version control |
| Docker | Containerization and deployment |

## Main Features

- Student Dashboard
- Add New Student
- View All Students
- Update Student Details
- Delete Student Records
- Search Students
- Filter Students by Department
- Filter Students by Academic Year
- Student Details View
- MongoDB Database Integration

## Student Information

The system manages the following student details:

- Register Number
- Student Name
- Email
- Department
- Academic Year
- Phone Number

## Project Folder Structure

```text
Student-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git

cd YOUR-REPOSITORY
```

### 2. Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend development URL:

`http://localhost:5173`

### 3. Backend Setup

Open another terminal:

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 4. Database Setup

1. Install and start MongoDB.
2. Open MongoDB Compass.
3. Connect using:

```text
mongodb://127.0.0.1:27017
```

4. The application uses the database named `student_management`.
5. Student records are stored in the `students` collection.

The database and collection can be created automatically when the application first inserts a student record.

## REST API Endpoints

Base URL:

`http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get student by ID |
| POST | /students | Add a new student |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## GitHub Team Collaboration

This project is developed collaboratively using GitHub.

### Branch Structure

- `main` – Main project branch
- `frontend` – Frontend development
- `backend` – Backend development
- `database` – Database development
- `docker-integration` – Integration and Docker deployment

### Git Workflow

```bash
git switch your-branch

git pull origin your-branch

git add .

git commit -m "Describe your changes"

git push origin your-branch
```

Team members submit Pull Requests to merge their completed work into the `main` branch.

## Docker Deployment

Docker will be used to containerize the frontend, backend and database services.

The Docker setup will include:

- Frontend container
- Backend container
- MongoDB container
- Docker Compose configuration

Docker build and deployment instructions will be added after integration is completed and tested.

## Project Team

Developed as a team project with four members.

| Member | Responsibility |
|---|---|
| Member 1 | Frontend Development |
| Member 2 | Backend Development |
| Member 3 | Database Development |
| Member 4 | Integration and Docker Deployment |

## Project Status

**Development in progress.**

The frontend, backend, database integration and Docker deployment will be completed and tested as part of the project development process.

## License

This project is developed for academic and educational purposes.
