const logg = require('../SOURCE/diagnostics_and_logs/console-log.js')
const db_module = require('../db/db.js');

function five_hundred_err(err, req, res, next) {
    console.error(err.stack);
    res.status(500).json({ error: 'An unexpected error occurred.' });
}

async function check_and_cunnect_to_db(db_name, client, _db) { // for the database connection which already does try/catch

    await client.connect();
    _db = client.db(db_name);
    logg.log_and_validate_db(_db);
    return _db;

}

async function get_and_check_collection(collection) {

  try {
    const db = await db_module.get_db();
    const collection = db.collection(collection);
    logg.log_and_validate_collection(collection);
    return collection;
  } catch (err) {
    throw err;
  }
}

async function try_db_call(call) {

    try { 
        const result = await call();
        logg.log_result(result);
        return result 
    } catch (err) {
        return {
            err_name: err.message,
            err_code: err.code,
            err_stack: err.stack,
            err_string: String(err)
        };
    }
}


module.exports = {
    five_hundred_err,
    check_and_cunnect_to_db,
    get_and_check_collection,
    try_db_call
};