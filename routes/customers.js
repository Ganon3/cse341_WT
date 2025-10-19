const router = require('express').Router();
const controllers = require('../controllers/customers');


// Get all customers
router.get('/', controllers.getAll);


module.exports = router;