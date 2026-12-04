# N6 - Middleware

Name: Mark Joshua Verosil
Section: IV-BSIT-A
Activity: N6 - Middleware

## Description

This project is a REST-style Student API using Node.js built-in HTTP module and custom middleware.

It includes:
- Logger Middleware: Displays the date, time, HTTP method, and URL of every request.
- JSON Middleware: Sets the Content-Type header to application/json.
- GET: Retrieve all students.
- GET by ID: Retrieve one student.
- POST: Add a new student.
- PUT: Update an existing student.
- DELETE: Remove a student.

## How to Run

Run this command in the terminal:

node index.js

Server URL:
http://localhost:8002

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get a student by ID |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Testing

All five API endpoints were tested using Thunder Client.
Screenshots of the requests, responses, and terminal logger output are saved in the screenshots folder.