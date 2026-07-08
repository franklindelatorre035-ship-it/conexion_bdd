const consulta = require('../CONFIG/ejecuta');

async function info_escritorio(cedula, nombre, apellido, direccion, contacto) {
    let sql = 'CALL sp_usuario(1, ?, ?, ?, NULL, NULL, ?, ?)';
    const resultado = await consulta.ejecutasql(sql, [cedula, nombre, apellido, direccion, contacto]);
    return resultado;
}

async function actualizar_usuario(cedula, nombre, apellido, direccion, contacto) {
    let sql = 'CALL sp_usuario(2, ?, ?, ?, NULL, NULL, ?, ?)';
    const resultado = await consulta.ejecutasql(sql, [cedula, nombre, apellido, direccion, contacto]);
    return resultado;
}

async function buscarPorCedula(cedula) {
    let sql = 'CALL sp_usuario(3, ?, NULL, NULL, NULL, NULL, NULL, NULL)';
    const resultado = await consulta.ejecutasql(sql, [cedula]);
    return resultado[0];
}

module.exports = { info_escritorio, actualizar_usuario, buscarPorCedula };