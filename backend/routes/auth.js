const jwt = require('jsonwebtoken');
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');

const router = express.Router();


// ========================================
// SIGN UP
// ========================================

router.post('/register', async function (req, res) {

    const {
        first_name,
        last_name,
        email,
        phone,
        password
    } = req.body;

    try {

        // Check whether email or phone already exists

        const [existingUsers] = await db.query(
            `SELECT
                customer_id,
                email,
                phone
             FROM customers
             WHERE email = ?
                OR phone = ?`,
            [
                email,
                phone
            ]
        );

        if (existingUsers.length > 0) {

            return res.status(400).json({
                message: 'Email or phone number already exists'
            });
        }


        // Hash password

        const passwordHash =
            await bcrypt.hash(password, 10);


        // Create customer

        const [result] = await db.query(
            `INSERT INTO customers
            (
                first_name,
                last_name,
                email,
                phone,
                password
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                first_name,
                last_name,
                email,
                phone,
                passwordHash
            ]
        );


        res.status(201).json({

            message: 'Registration successful',

            customer_id: result.insertId

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: 'Registration failed',

            error: error.message

        });
    }
});


/* ========================================
   GENERATE ADMIN JWT TOKEN
======================================== */

router.post('/token', async function (req, res) {
    const { username, password } = req.body;

    if (
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        !username.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'Username and password are required'
        });
    }

    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    if (!adminUsername || !adminPassword || !jwtSecret) {
        console.error('Admin token configuration is missing');

        return res.status(500).json({
            message: 'Authentication is not configured'
        });
    }

    // Only the configured admin credentials are accepted.
    if (
        username.trim() !== adminUsername ||
        password !== adminPassword
    ) {
        return res.status(401).json({
            message: 'User is not authorized to generate a token'
        });
    }

    try {
        const accessToken = jwt.sign(
            {
                role: 'admin'
            },
            jwtSecret,
            {
                expiresIn: '30m',
                subject: 'api-admin'
            }
        );

        return res.status(200).json({
            message: 'Token generated successfully',
            accessToken,
            tokenType: 'Bearer',
            expiresIn: 1800
        });
    } catch (error) {
        console.error('Token generation failed');

        return res.status(500).json({
            message: 'Token generation failed'
        });
    }
});


// ========================================
// LOGIN
// ========================================

router.post('/login', async function (req, res) {

    const {
        email,
        password
    } = req.body;

    try {

        // Find customer by email

        const [users] = await db.query(
            `SELECT
                customer_id,
                first_name,
                last_name,
                email,
                phone,
                password
             FROM customers
             WHERE email = ?`,
            [email]
        );


        if (users.length === 0) {

            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }


        const user = users[0];


        // Compare entered password with
        // hashed password from database

        const passwordMatch =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!passwordMatch) {

            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }


        // Create login session

        req.session.customer = {

            customer_id: user.customer_id,

            first_name: user.first_name,

            last_name: user.last_name,

            email: user.email,

            phone: user.phone

        };


        res.status(200).json({

            message: 'Login successful',

            customer: req.session.customer

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: 'Login failed',

            error: error.message

        });
    }
});

// ========================================
// GET CURRENT LOGGED-IN CUSTOMER
// ========================================

router.get('/me', function (req, res) {

    if (!req.session.customer) {

        return res.status(401).json({
            message: 'User is not logged in'
        });
    }

    res.status(200).json({
        customer: req.session.customer
    });
});


// ========================================
// LOGOUT
// ========================================

router.post('/logout', function (req, res) {

    req.session.destroy(function (error) {

        if (error) {

            console.error(error);

            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        res.status(200).json({
            message: 'Logout successful'
        });
    });
});

module.exports = router;