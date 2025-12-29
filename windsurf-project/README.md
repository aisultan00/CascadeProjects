# EduPlatform - Full-Stack Online Learning Platform

This is a complete full-stack online learning platform built with the MERN stack (MongoDB, Express, React, Node.js) and containerized with Docker.

## ✨ Features

- **Modern UI/UX**: Clean, minimal, and responsive design inspired by Notion and Linear.
- **Role-Based Access Control**: Admin, Teacher, and Student roles with different permissions.
- **Comprehensive Course Management**: Create, manage, and enroll in courses with modules and various lesson types (video, text, assignments, tests).
- **Student Submissions & Grading**: Students can submit assignments and projects, and teachers can provide grades and feedback.
- **Reviews and Ratings**: Enrolled students can leave reviews, affecting a teacher's average rating.
- **Top Lists**: Automatically generated lists for top teachers and students.
- **Authentication**: Secure JWT-based authentication with access and refresh tokens.
- **Scheduled Jobs**: Cron jobs for automated tasks like updating course statuses.
- **Seed Script**: Populate the database with realistic sample data for easy development.
- **Dockerized**: Fully containerized for easy setup and deployment.
- **Security Features**: Rate limiting, CORS protection, input sanitization, helmet headers, file upload validation.
- **Error Handling**: Comprehensive error handling with logging system.
- **Refresh Token Support**: Automatic token refresh for better UX.

## 🚀 Tech Stack

- **Frontend**: React, Vite, Zustand, TailwindCSS, Framer Motion, Axios
- **Backend**: Node.js, Express, Mongoose, JWT, Bcrypt, Node-Cron
- **Database**: MongoDB
- **Containerization**: Docker, Docker Compose

## ⚙️ Getting Started

### Prerequisites

- Docker and Docker Compose installed on your machine.
- Node.js (v18+)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd project-directory
```

### 2. Environment Variables

Create a `.env` file in the root of the project by copying the example file:

```bash
cp .env.example .env
```

Now, open the `.env` file and fill in the required environment variables. You'll need to provide secrets for JWT.

### 3. Running with Docker

This is the recommended way to run the project. It sets up the client, server, and database containers.

```bash
docker-compose up --build
```

- The client will be available at `http://localhost:3000`.
- The server will be available at `http://localhost:5000`.
- The MongoDB database will be running on port `27017`.

### 4. Seeding the Database

After the containers are up and running, you can seed the database with sample data. Open a new terminal and run:

```bash
docker-compose exec server npm run seed
```

This will create an admin, teachers, students, courses, and more.

### 5. Manual Installation (Without Docker)

If you prefer to run the services manually:

**Backend:**

```bash
cd server
npm install
npm run dev
```

**Frontend:**

```bash
cd client
npm install
npm run dev
```

Make sure you have a local MongoDB instance running and have updated the `MONGO_URI` in your `.env` file accordingly.
