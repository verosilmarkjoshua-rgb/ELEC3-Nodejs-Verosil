
// Name: Mark Joshua Verosil
// Section: IV-BSIT-A
// Activity: N3 - File Manager with fs and path
// Date: November 28, 2026

const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");

if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder);
}

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv.slice(4).join(" ");

const filePath = path.join(filesFolder, fileName || "");

switch (command) {
    case "create":
        if (!fileName) {
            console.log("Please provide a file name.");
            break;
        }

        if (fs.existsSync(filePath)) {
            console.log("File already exists.");
            break;
        }

        fs.writeFileSync(filePath, content || "");
        console.log("File created:", fileName);
        break;

    case "read":
        if (!fileName) {
            console.log("Please provide a file name.");
            break;
        }

        if (!fs.existsSync(filePath)) {
            console.log("File not found:", fileName);
            break;
        }

        console.log(fs.readFileSync(filePath, "utf8"));
        break;

    case "update":
        if (!fileName) {
            console.log("Please provide a file name.");
            break;
        }

        if (!fs.existsSync(filePath)) {
            console.log("File not found:", fileName);
            break;
        }

        fs.appendFileSync(filePath, "\n" + content);
        console.log("File updated:", fileName);
        break;

    case "delete":
        if (!fileName) {
            console.log("Please provide a file name.");
            break;
        }

        if (!fs.existsSync(filePath)) {
            console.log("File not found:", fileName);
            break;
        }

        fs.unlinkSync(filePath);
        console.log("File deleted:", fileName);
        break;

    case "list":
        const fileNames = fs.readdirSync(filesFolder);

        if (fileNames.length === 0) {
            console.log("No files found.");
            break;
        }

        fileNames.forEach((name) => {
            const currentPath = path.join(filesFolder, name);

            if (fs.statSync(currentPath).isFile()) {
                const fileContent = fs.readFileSync(currentPath, "utf8");

                console.log("--------------------");
                console.log("Full Path:", currentPath);
                console.log("File Name:", path.basename(currentPath));
                console.log("Extension:", path.extname(currentPath));
                console.log("Contents:", fileContent);
            }
        });
        break;

    default:
        console.log("Available commands: create, read, update, delete, list");
}
