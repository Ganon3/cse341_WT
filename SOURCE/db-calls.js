const { ObjectId } = require('mongodb');
const err_handling = require('../SOURCE/error-handler');


// customer calls

async function get_all_customers() {
return err_handling.try_db_call(async () => {

    const collection = await err_handling.get_and_check_collection(COLLECTION_NAME);
    const customers  = await collection.find({}).toArray();
    return customers;

    })
}

module.exports = {
    get_all_customers
};
