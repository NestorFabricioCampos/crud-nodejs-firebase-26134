// Modulo nativo preinstalado HTTP en Node
// El Servidor escucha solamente en localhost
// Hacemos un Servidor:

const http = require('http');

const server = http.createServer((request, response) => {
    console.log(request.url, request.method);
    response.end('Hola Frontend');
});

server.listen(3000, () => console.log("http://localhost:3000"));


