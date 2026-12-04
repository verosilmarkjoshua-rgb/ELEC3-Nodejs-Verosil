// Name: Mark Joshua Verosil
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: December 4, 2026

// Load the built-in http module
const http = require('http');

// Create the server
// This function runs every time someone visits the server
// req = the request (what the visitor asked for)
// res = the response (what we send back)
const server = http.createServer(function (req, res) {

    // These two variables will hold the status code and the page to show
    let statusCode = 200;
    let page = '';

    // Check which page the visitor asked for
    if (req.url === '/') {
        page = '<h1>Welcome to My Home Page</h1>' +
               '<p>Name: Mark Joshua Verosil</p>' +
               '<p>Section: IV-BSIT-A</p>';

    } else if (req.url === '/about') {
        page = '<h1>About Me</h1>' +
               '<p>I am Mark Joshua Verosil, a BSIT student interested in playing Wild Rift.</p>';

    } else if (req.url === '/contact') {
        page = '<h1>Contact</h1>' +
               '<p>You can contact me through my email: mark.joshua.verosil@students.national-u.edu.ph</p>';

    } else {
        // Any other address is not found
        statusCode = 404;
        page = '<h1>404 - Page not found</h1>';
    }

    // Send the response (the same code is used for every page)
    res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page);
});

// Start the server on port 8000
server.listen(8000, function () {
    console.log('Server running at http://localhost:8000');
});


// EXPLANATION:
// This program uses Node.js's built-in http module to create a web server.
// The server checks req.url to see which page the visitor asked for.
// It shows the Home page for "/", the About page for "/about",
// and the Contact page for "/contact".
// Any other address gets a 404 "Page not found" message.
// To run it, type "node server_simple.js" in the terminal,
// then open http://localhost:8000 in your browser.