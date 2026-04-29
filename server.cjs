const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8084;
// 绑定所有网络接口 (0.0.0.0) 以便局域网内其他设备访问
const HOST = '0.0.0.0';

http.createServer((req, res) => {
    let decodedUrl = decodeURIComponent(req.url);
    console.log("Request URL:", req.url);
    console.log("Decoded URL:", decodedUrl);
    let filePath = '.' + decodedUrl;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = path.extname(filePath);
    let contentType = 'text/html';
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(500);
            res.end('Error: ' + error.code + ' ..\n');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
}).listen(PORT, HOST, () => {
    console.log(`Server running locally at http://127.0.0.1:${PORT}/`);
    console.log(`Server accessible on network at http://192.168.1.16:${PORT}/`);
});