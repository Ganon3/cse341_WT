// to log to console and add to local log file

async function log_and_validate_db(_db) {

    let count = await _db.listCollections().toArray();
    if ((count.length) === 0) { 
        throw new Error('No collections found in the database!!!')
    }
    else {console.log('Connected to MongoDB: ' + _db.databaseName);}
    
}

async function log_and_validate_collection(collection) {

    const count = await collection.countDocuments();
    console.log('Collection object found: ' + collection.namespace);
    if (count === 0) {console.log('Warning: Collection ' + collection.namespace + ' is empty!');}
     
}

async function log_result(result) {
    console.log('Database operation result: ' + JSON.stringify(result));
}


module.exports = {
    log_and_validate_db,
    log_and_validate_collection,
    log_result
};
