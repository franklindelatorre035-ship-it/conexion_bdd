const consulta = require('../CONFIG/ejecuta');

async function validarUsuario(usuario, clave) {

    let sql = 'CALL sp_usuario(0, NULL, NULL, NULL, ?, ?, NULL, NULL)';

    const resultado = await consulta.ejecutasql(sql, [usuario, clave]);
    
    return resultado[0]; 
};

module.exports = { validarUsuario };