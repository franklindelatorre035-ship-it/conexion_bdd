const http = require('http'); //Modulo built-in de Node
const url = require('url'); 
const fs = require('fs'); //Modulo para manejar archivos
const path = require('path'); //Modulo para manejar rutas de archivos


const server = http.createServer((req, res) => {
res.setHeader('Content-Type', 'text/html ;charset=utf-8');
const parsedUrl = url.parse(req.url, true);
const pathname = parsedUrl.pathname;
const query = parsedUrl.query;
const num1 = query.n1;
const num2 = query.n2;

    if (req.method === 'GET' && req.url.startsWith('/sumar')) {

            if (num1 && num2) {
                const resultado = parseFloat(num1) + parseFloat(num2);
                return res.end(`<p>El resultado de la suma es: ${resultado}</p>
                  <button onclick="window.location.href='/'">
                        Regresar
                     </button>
                  `);
              
            }
            else {
                res.end('<p>No hay valores a sumar</p>');
            }
    
    }

    if (req.method === 'GET' && req.url.startsWith('/restar')) {

            if (num1 && num2) {
                const resultado = parseFloat(num1) - parseFloat(num2);
                res.end(`<p>El resultado de la resta es: ${resultado}</p>
                  <button onclick="window.location.href='/'">
                        Regresar
                     </button>
                  
                  `);
              
            }
            else {
                res.end('<p>No hay valores a restar</p>');
            }
    }

    if (req.method === 'GET' && req.url.startsWith('/multiplicar')) {

            if (num1 && num2) {
                const resultado = parseFloat(num1) * parseFloat(num2);
                res.end(`<p>El resultado de la multiplicación es: ${resultado}</p>
                  <button onclick="window.location.href='/'">
                        Regresar
                     </button>
                  `);
            }
            else {
                res.end('<p>No hay valores a multiplicar</p>');
            }
    }

    if (req.method === 'GET' && req.url.startsWith('/dividir?')) {

            if (num1 && num2) {
                if (parseFloat(num2) !== 0) {
                    const resultado = parseFloat(num1) / parseFloat(num2);
                    res.end(`<p>El resultado de la división es: ${resultado}</p>
                     <button onclick="window.location.href='/'">
                        Regresar
                     </button>
                     `);
                } else {
                    res.end('<p>No se puede dividir por cero</p>');
                }   
            }
            else {
                res.end('<p>No hay valores a dividir</p>');
            }
    }

    else{
                res.statusCode = 200; // codigo de exito
                res.setHeader('Content-Type', 'text/html');
                const filePath = path.join(__dirname, '..', 'VISTA', 'index.html');
                fs.readFile(filePath, 'utf-8', (err, content) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'text/html' });
                        res.end('<h1>Error cargando index.html</h1>');
                    } else {
                        res.writeHead(200, { 'Content-Type': 'text/html' });
                        res.end(content);
                    }
                });
            }
        });

const PORT = process.env.PORT;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});