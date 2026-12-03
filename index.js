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
            contentType = "text/css";
            statusCode = 200;
            break;
        case "/assets/fonts/Geist/Geist-VariableFont_wght.ttf":
            fileName = "assets/fonts/Geist/Geist-VariableFont_wght.ttf";
            statusCode = 200;
            contentType = "font/ttf";
            break;
        default:
            fileName = "404.html";
            statusCode = 404;
    }

    fs.readFile(fileName, (err, data) => {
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