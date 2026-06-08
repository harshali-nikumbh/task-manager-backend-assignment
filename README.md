# Task Manager API

## Overview

A full-stack Task Manager application built using React, Node.js, Express.js, MongoDB, JWT Authentication, and bcrypt password hashing.

## Features

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Role-Based Access (User/Admin)
* Create Tasks
* Read Tasks
* Update Tasks
* Delete Tasks
* React Frontend Integration

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs

### Frontend

* React.js
* Axios
* Vite

## Project Structure

backend/
├── controllers/
├── middleware/
├── models/
├── routes/
├── config/

frontend/
├── src/
├── public/

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Running the Application

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
http://localhost:5000
```

## Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

## API Endpoints

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

### Tasks

* GET `/api/tasks`
* POST `/api/tasks`
* PUT `/api/tasks/:id`
* DELETE `/api/tasks/:id`

## Scalability Notes

* Modular architecture using controllers, routes, models, and middleware.
* JWT authentication supports stateless scaling.
* Redis can be added for caching.
* Docker can be used for deployment.
* Load balancing can be introduced for handling higher traffic.

## Author

Harshali Nikumbh
