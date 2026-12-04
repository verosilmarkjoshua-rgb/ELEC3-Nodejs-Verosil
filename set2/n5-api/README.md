# N5 – REST-style Student API

**Name:** Mark Joshua Verosil  
**Section:** IV-BSIT-A  
**Activity:** N5 – REST-style API

## Description
This project is a REST-style Student API built using Node.js and the built-in HTTP module. It allows users to retrieve, add, update, and delete student records. Student data is stored in an array inside the program.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

## How to Run
1. Open the project folder in VS Code.
2. Open the terminal.
3. Run `node index.js`.
4. Open `http://localhost:8001/api/students` in a browser to view all students.

## Testing
All five API endpoints were tested using Thunder Client.