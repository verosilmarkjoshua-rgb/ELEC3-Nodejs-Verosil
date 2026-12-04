
// Name: Mark Joshua Verosil
// Section: IV-BSIT-A
// Activity: N6 - Middleware
// Date: December 4, 2026

const http = require('http');

// Sample student records
let students = [
    { id: 1, name: 'John Santos', course: 'BSIT', year: 1 },
    { id: 2, name: 'Maria Cruz', course: 'BSCS', year: 2 },
    { id: 3, name: 'James Reyes', course: 'BSIT', year: 3 }
];

// Middleware 1: Logger Middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(
        `[${dateTime}] ${req.method} ${req.url}`
    );

    next();
}

// Middleware 2: JSON Content-Type Middleware
function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json');
    next();
}

// Run middleware functions in sequence
function runMiddleware(req, res, middlewares, done, index = 0) {
    if (index < middlewares.length) {
        middlewares[index](req, res, () => {
            runMiddleware(req, res, middlewares, done, index + 1);
        });
    } else {
        done();
    }
}

// Read JSON request body
function readBody(req, callback) {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', () => {
        try {
            callback(null, JSON.parse(body));
        } catch (error) {
            callback(error, null);
        }
    });
}

// Create HTTP server
const server = http.createServer((req, res) => {

    // Execute both middleware functions
    runMiddleware(req, res, [
        loggerMiddleware,
        jsonMiddleware
    ], () => {

        const url = new URL(req.url, `http://${req.headers.host}`);
        const pathname = url.pathname;
        const method = req.method;

        // GET: Retrieve all students
        if (method === 'GET' && pathname === '/api/students') {
            res.writeHead(200);
            res.end(JSON.stringify(students));
        }

        // GET: Retrieve one student
        else if (method === 'GET' && /^\/api\/students\/\d+$/.test(pathname)) {
            const id = Number(pathname.split('/')[3]);
            const student = students.find(s => s.id === id);

            if (student) {
                res.writeHead(200);
                res.end(JSON.stringify(student));
            } else {
                res.writeHead(404);
                res.end(JSON.stringify({
                    message: 'Student not found'
                }));
            }
        }

        // POST: Add a student
        else if (method === 'POST' && pathname === '/api/students') {
            readBody(req, (error, newStudent) => {
                if (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: 'Invalid JSON data'
                    }));
                    return;
                }

                if (
                    !newStudent.name ||
                    !newStudent.course ||
                    !Number.isInteger(newStudent.year)
                ) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: 'Name, course, and valid year are required'
                    }));
                    return;
                }

                const student = {
                    id: students.length > 0
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    name: newStudent.name,
                    course: newStudent.course,
                    year: newStudent.year
                };

                students.push(student);

                res.writeHead(201);
                res.end(JSON.stringify(student));
            });
        }

        // PUT: Update a student
        else if (method === 'PUT' && /^\/api\/students\/\d+$/.test(pathname)) {
            const id = Number(pathname.split('/')[3]);
            const student = students.find(s => s.id === id);

            if (!student) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    message: 'Student not found'
                }));
                return;
            }

            readBody(req, (error, updatedData) => {
                if (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: 'Invalid JSON data'
                    }));
                    return;
                }

                if (
                    !updatedData.name ||
                    !updatedData.course ||
                    !Number.isInteger(updatedData.year)
                ) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: 'Name, course, and valid year are required'
                    }));
                    return;
                }

                student.name = updatedData.name;
                student.course = updatedData.course;
                student.year = updatedData.year;

                res.writeHead(200);
                res.end(JSON.stringify(student));
            });
        }

        // DELETE: Remove a student
        else if (method === 'DELETE' && /^\/api\/students\/\d+$/.test(pathname)) {
            const id = Number(pathname.split('/')[3]);
            const index = students.findIndex(s => s.id === id);

            if (index !== -1) {
                const deletedStudent = students.splice(index, 1)[0];

                res.writeHead(200);
                res.end(JSON.stringify({
                    message: 'Student deleted successfully',
                    student: deletedStudent
                }));
            } else {
                res.writeHead(404);
                res.end(JSON.stringify({
                    message: 'Student not found'
                }));
            }
        }

        // Unknown endpoint
        else {
            res.writeHead(404);
            res.end(JSON.stringify({
                message: 'Endpoint not found'
            }));
        }
    });
});

// Start server
server.listen(8002, () => {
    console.log('Student API with Middleware running at http://localhost:8002');
});
