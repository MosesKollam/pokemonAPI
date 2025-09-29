const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');
const port_path = process.env.PORT||10000
const basepath = `${__dirname}`;
const index = fs.readFileSync(path.join(basepath, 'pokemon.html'), 'utf-8');
const pokecard = fs.readFileSync(path.join(basepath, 'cards.html'), 'utf-8');

const server = http.createServer(function (request, response) {
    const parsedUrl = url.parse(request.url, true);
    const pathname = parsedUrl.pathname;

    if (pathname === "/" || pathname === "/overview") {
        let new_card = index.replace(/{%Pokemon Card%}/g, pokecard);
        response.end(new_card);
    } else {
        let contentType = 'text/plain';
        const forward_path = path.join(basepath, pathname);
        fs.readFile(forward_path, function (error, data) {
            const ext = path.extname(forward_path);
            if (ext === '.css') contentType = "text/css";
            if (ext === '.js') contentType = "application/javascript";
            if (ext === '.png') contentType = "image/png";
            if (ext === '.jpg') contentType = "image/jpg";
            if (ext === '.jpeg') contentType = "image/jpeg";
            if (ext === '.html') contentType = "text/html";
            response.writeHead(200, { 'Content-type': contentType });
            response.end(data);
        })
    }
});

server.listen(port_path, function () {
    console.log('Server running at http://127.0.0.1:8000');
});


