const db_call = require('../SOURCE/db-calls');

const getAll = async (req, res, next) => {

    const result = await db_call.get_all_customers();
    if (result.err_name) {
        res.status(204);
        res.json(result);
    } else {
        res.status(200);
        res.json(result);
    }
}

module.exports = {
    getAll
}
