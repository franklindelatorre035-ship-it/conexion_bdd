const express = require('express');

const path = require('path');

const app = express();

const fs = require('fs');

const PORT = process.env.PORT || 3000;


app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use('/PUBLIC', express.static(path.join(__dirname, '..', 'PUBLIC')));

app.post('/api', async (req, res) => {
    const { usuario, clave, cedula } = req.body || {};

    if (usuario !== 'jose' || clave !== '#!*123') {
        return res.status(401).json({
            mensaje: "Usuario o clave de la API incorrectos"
        });
    }

    const escritorio = require('../MODELO/escritorio.js');
    const cedulaInt = parseInt(cedula, 10) || 0;
    const filas = await escritorio.buscarPorCedula(cedulaInt);

    if (!filas || filas.length === 0) {
        return res.status(444).json({
            mensaje: "No se encontraron datos para la cédula proporcionada en la Base de Datos"
        });
    }

    const datosUsuario = filas[0];
    return res.status(200).json({   
        cedula: datosUsuario.usu_cedula,
        nombres: datosUsuario.usu_nombres,
        apellidos: datosUsuario.usu_apellidos,
        direccion: datosUsuario.usu_direccion,
        contacto: datosUsuario.usu_contacto
    });
});



// Al entrar a localhost:3000, lo primero que responde es el Login

app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, '..', 'VISTA', 'login.html'));

});



 

/*app.post('/logeo', async (req, res) => {

    try {

        const valida_usuario = require('../MODELO/logeo.js');

       

        const usuario = req.body.usuario;

        const clave = req.body.password;



        const resultado = await valida_usuario.validarUsuario(usuario, clave);



        if (resultado === "1") {

            return res.send("si");

        } else {

            return res.send("no");

        }

    } catch (error) {

        console.error("Error en la ruta /logeo:", error);

        return res.status(500).send("Error interno del servidor");

    }

});*/



app.get('/logeo', (req, res) => {
    const valida_usuario = require('../MODELO/logeo.js');
    const usuario = req.query.usuario;
    const clave = req.query.password;

    valida_usuario.validarUsuario(usuario, clave).then((resultado) => {
        if (resultado && resultado.length > 0) {
            return res.sendFile(path.resolve(__dirname, '..', 'VISTA', 'escritorio.html'));
        } else {
            res.send(`
                <script>
                    alert("Inicio de sesión incorrecto!");
                    window.location.href = "../";
                </script>
            `);
        }
    }).catch((error) => {
        console.error("Error en el login:", error);
        res.status(500).send("Error interno del servidor");
    });
});  









 

/*  

app.get('/escritorio', (req, res) => {

    const escritorio = require('../MODELO/escritorio.js');

    const nombre = req.query.nombre;

    const apellido = req.query.apellido;

    const direccion = req.query.direccion;



    if (!nombre || !apellido || !direccion) {

        return res.send(`<script>alert("no tienes acceso"); window.location.href = "/";</script>`);

    }



    const resultado = escritorio.info_escritorio(nombre,apellido,direccion);

    res.cookie('texto', resultado);

    res.sendFile(path.join(__dirname, '..', 'VISTA', 'info.html'));

});*/

app.get('/escritorio', async (req, res) => {
    const { cedula, nombre, apellido, direccion, contacto, accion } = req.query;
    const escritorio = require('../MODELO/escritorio.js');

    if (cedula && nombre && apellido && direccion && contacto) {
        if (accion === 'editar') {
            await escritorio.actualizar_usuario(cedula, nombre, apellido, direccion, contacto);
        } else {
            await escritorio.info_escritorio(cedula, nombre, apellido, direccion, contacto);
        }

        let usuarioProcesado = {
            usu_cedula: cedula,
            usu_nombres: nombre,
            usu_apellidos: apellido,
            usu_direccion: direccion,
            usu_contacto: contacto
        };
        res.cookie('ultimo_usuario', JSON.stringify(usuarioProcesado));
    }

    res.sendFile(path.join(__dirname, '..', 'VISTA', 'escritorio.html'));
});


app.get('/salir', (req, res) => {
    res.clearCookie('texto');
    res.redirect('/');
});



// calculadora




/*
app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, '..', 'VISTA', 'index.html'));

});



// Calculadora con try-catch

app.get('/calcular', (req, res) => {

    try {

        const { n1, n2, operacion } = req.query;



        const num1 = parseFloat(n1);

        const num2 = parseFloat(n2);



        if (isNaN(num1) || isNaN(num2)) {

            throw new Error("Debe ingresar números válidos");

        }



       



        let resultado;



        if (operacion === "sumar") {

            resultado = num1 + num2;

        }

        else if (operacion === "restar") {

            resultado = num1 - num2;

        }

        else if (operacion === "multiplicar") {

            resultado = num1 * num2;

        }

        else if (operacion === "dividir") {

            if (num2 === 0) {

                throw new Error("No se puede dividir para cero");

            }

            resultado = num1 / num2;

        }

       



        res.send(`

            <h2>Resultado: ${resultado}</h2>

            <a href="/">Regresar</a>

        `);



    } catch (error) {

        res.send(`

            <h2>Error</h2>

            <p>${error.message}</p>

            <a href="/">Regresar</a>

        `);

    }

});
*/



// escritorio

app.get('/escritorio', (req, res) => {

    res.sendFile(path.join(__dirname, '..', 'VISTA', 'escritorio.html'));

});

app.listen(PORT, () => {

    console.log(`Servidor corriendo en http://localhost:${PORT}`);

});