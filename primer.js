const http = require('http'); // Modulo built -in de Node

const server = http.createServer((req, res) => {
    res.statusCode = 200; // Codigo de exito
    res.setHeader('Content-Type', 'text/plain'); 
    res.end('¡hola, mundo desde node.js!\n'); // Respuesta al cliente
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});