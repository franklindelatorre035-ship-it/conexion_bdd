const mysql = require('mysql2/promise');
const dbConfig = require('./config');

let pool;

const createPool = () => {
    pool = mysql.createPool(dbConfig);
    console.log('Pool de MYSQL creado correctamente');
};

const query = async (sql, params = []) => {
    if (!pool) createPool();

    try {
        const [results] = await pool.execute(sql, params);
        return results;
    } catch (error) {
        console.error('Error en la consulta SQL: ', error.message);
        throw error;
    }
};

const getConnection = async () => {
    if (!pool) createPool();
    return await pool.getConnection();
};

module.exports = {
    query,
    getConnection,
    pool: () => pool
};