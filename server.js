const express = require('express');
const app     = express();

const bodyParser = require('body-parser');
const cors       = require('cors');
const mongodb    = require('./db/db');

require('dotenv').config();
const PORT = process.env.PORT || 3000;

const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger-output.json');


// Middleware
app.use(bodyParser.json());
app.use(cors());


// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.use('/', require('./routes/index'));


// 500 error handler
app.use(require('./SOURCE/error-handler').five_hundred_err);


// Connect to MongoDB and start the server || throw error if connection fails
mongodb.initialize(function(err, _db) {

    if (err) {console.log(err); throw err;}

    else {
        app.listen(PORT)
        console.log(`Server is running on port: ${PORT}`);
    }
})
