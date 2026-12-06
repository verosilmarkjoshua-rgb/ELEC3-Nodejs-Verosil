// Name: Mark Joshua Verosil
// Section: IV-BSIT-A
// Activity: N5 - REST-style API
// Date: December 4, 2026

// Load the built-in http module
const http = require('http');

// Sample student records (this list acts as our "database")
let students = [
    { id: 1, name: 'John Santos', course: 'BSIT', year: 1 },
    { id: 2, name: 'Maria Cruz', course: 'BSCS', year: 2 },
    { id: 3, name: 'James Reyes', course: 'BSIT', year: 3 }
];

// The ID that the next new student will get
let nextId = 4;


// HELPER 1: send a JSON response
// (we use this everywhere so we don't repeat the same code)
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

// HELPER 2: read the data sent by the user (used by POST and PUT)
function readBody(req, callback) {
    let body = '';

    // The data arrives in small pieces, so we add them together
    req.on('data', function (chunk) {
        body += chunk;
    });

    // When all the pieces have arrived, call the function we were given
    req.on('end', function () {
        callback(body);
    });
}

// HELPER 3: check that the student data is complete
function isValid(data) {
    return data.name && data.course && Number.isInteger(data.year);
}


// Create the server
const server = http.createServer(function (req, res) {

    // Get the path without anything after "?"
    const pathname = req.url.split('?')[0];
    const method = req.method;

    // "/api/students/2" becomes ['', 'api', 'students', '2'], so the ID is at position 3
    const id = Number(pathname.split('/')[3]);

    // GET: show all students
    if (method === 'GET' && pathname === '/api/students') {
        sendJson(res, 200, students);
    }

    // GET: show one student by ID
    else if (method === 'GET' && pathname.startsWith('/api/students/')) {
        const student = students.find(function (s) {
            return s.id === id;
        });

        if (student) {
            sendJson(res, 200, student);
        } else {
            sendJson(res, 404, { message: 'Student not found' });
        }
    }

    // POST: add a new student
    else if (method === 'POST' && pathname === '/api/students') {
        readBody(req, function (body) {
            try {
                const data = JSON.parse(body);

                if (!isValid(data)) {
                    sendJson(res, 400, { message: 'Name, course, and valid year are required' });
                    return;
                }

                const student = {
                    id: nextId,
                    name: data.name,
                    course: data.course,
                    year: data.year
                };

                nextId = nextId + 1;
                students.push(student);
                sendJson(res, 201, student);

            } catch (error) {
                sendJson(res, 400, { message: 'Invalid JSON data' });
            }
        });
    }

    // PUT: update a student
    else if (method === 'PUT' && pathname.startsWith('/api/students/')) {
        const student = students.find(function (s) {
            return s.id === id;
        });

        if (!student) {
            sendJson(res, 404, { message: 'Student not found' });
            return;
        }

        readBody(req, function (body) {
            try {
                const data = JSON.parse(body);

                if (!isValid(data)) {
                    sendJson(res, 400, { message: 'Name, course, and valid year are required' });
                    return;
                }

                student.name = data.name;
                student.course = data.course;
                student.year = data.year;
                sendJson(res, 200, student);

            } catch (error) {
                sendJson(res, 400, { message: 'Invalid JSON data' });
            }
        });
    }

    // DELETE: remove a student
    else if (method === 'DELETE' && pathname.startsWith('/api/students/')) {
        const index = students.findIndex(function (s) {
            return s.id === id;
        });

        if (index === -1) {
            sendJson(res, 404, { message: 'Student not found' });
        } else {
            // splice removes the student from the list
            const deleted = students.splice(index, 1)[0];
            sendJson(res, 200, { message: 'Student deleted successfully', student: deleted });
        }
    }

    // Any other address
    else {
        sendJson(res, 404, { message: 'Endpoint not found' });
    }
});

// Start the server on port 8001
server.listen(8001, function () {
    console.log('Student API running at http://localhost:8001');
});


// EXPLANATION:
// This program creates a REST-style API using Node.js's built-in http module.
// It stores student records in a list and lets the user manage them with
// four HTTP methods: GET (view), POST (add), PUT (update), and DELETE (remove).
// The server checks the method and the URL path to decide what to do.
// Status codes tell the result: 200 = OK, 201 = created,
// 400 = bad request, and 404 = not found.
// The data is kept in memory, so the list resets when the server restarts.