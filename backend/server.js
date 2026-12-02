const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});
const express = require('express');
const session = require('express-session');
const cors = require('cors');


const customerRoutes =
    require('./routes/customers');

const categoryRoutes =
    require('./routes/categories');

const productRoutes =
    require('./routes/products');

const authRoutes =
    require('./routes/auth');

const cartRoutes =
    require('./routes/cart');

const db = require('./db');

const app = express();

const PORT = 3000;

app.use(
    cors({
        origin: true,
        credentials: true
    })
);

app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, '../frontend')
    )
);

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false
        }
    })
);


app.use(
    '/api/customers',
    customerRoutes
);

app.use(
    '/api/categories',
    categoryRoutes
);

app.use(
    '/api/products',
    productRoutes
);

app.use(
    '/api/auth',
    authRoutes
);

app.use(
    '/api/cart',
    cartRoutes
);

app.get('/', async function (req, res) {

    try {

        const [rows] = await db.query(
            'SELECT 1 AS result'
        );

        res.json({
            message: 'Ecommerce API is running',
            database: rows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Database connection failed'
        });

    }

});


app.listen(PORT, function () {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});