const { query } = require('./conexion');

async function ejecutasql(SQL, params = []) {
   try {
        const custom = await query(SQL, params);
        return custom;
    } catch (err){
        console.error('Error general:', err);
        return err;
    }
}

module.exports = { ejecutasql };