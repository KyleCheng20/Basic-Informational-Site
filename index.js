import http from "node:http";
import fs from "node:fs";

const server = http.createServer((req, res) => {
    let fileName = "";
    let statusCode;
    let contentType = "text/html";

    switch(req.url) {
        case "/":
            fileName = "index.html";
            statusCode = 200;
            break;
        case "/about":
            fileName = "about.html";
            statusCode = 200;
            break;
        case "/contact-me":
            fileName = "contact-me.html";
            statusCode = 200;
            break;
        case "/style.css":
            fileName = "style.css";
            statusCode = 200;
            break;
        default:
            fileName = "404.html";
            statusCode = 404;
    }

    if(fileName === "style.css") {
        contentType = "text/css";
    }

    fs.readFile(fileName, "utf8", (err, data) => {
        if(err) {
            console.log(err);
            res.writeHead(500);
            res.end("Internal Server Error");
            return;
        }

        res.writeHead(statusCode, {"Content-Type": contentType});
        res.end(data);
    });
    
});

server.listen(8080);