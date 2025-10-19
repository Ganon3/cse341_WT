require('dotenv').config();
const uri = process.env.MONGO_URI;
const dbn = process.env.DB_NAME || 'WATER_TOWER';

const { MongoClient } = require('mongodb');
const client = new MongoClient(uri);
const err_handling = require('../SOURCE/error-handler');

let _db;

async function initialize(start_surver) {
    
    if (_db) { start_surver(null, _db) }

    else { try {

        _db = await err_handling.check_and_cunnect_to_db(dbn, client, _db); // will throw error
        start_surver(null, _db); 

    } catch (err) { start_surver(err, _db)} 
    }
          
}

function get_db() {

  if (_db) {return _db} 
  else {console.log('database not initialized!');}

}

module.exports = {
    initialize,
    get_db
};