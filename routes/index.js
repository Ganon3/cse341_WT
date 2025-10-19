const router = require('express').Router();

router.get('/', (req, res) => {res.send('Welcome to the Water Tower API!');}); // Sample route -- http://localhost:8000/
router.use('/customers', require('./customers'));

module.exports = router;