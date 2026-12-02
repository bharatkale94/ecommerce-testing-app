
const bcrypt = require('bcrypt');
const express = require('express');
const db = require('../db');
const authenticateToken = require('../middleware/authenticateToken');

const router = express.Router();

// ========================================
// COMMON AUTHORIZATION HELPER
// ========================================

function isAdminOrOwnCustomer(req, customerId) {
    const isAdmin = req.user.role === 'admin';

    const isOwnAccount =
        Number(req.user.customer_id) === Number(customerId);

    return isAdmin || isOwnAccount;
}


// ========================================
// GET ALL CUSTOMERS
// ========================================

router.get('/', authenticateToken, async function (req, res) {

    try {

        const [rows] = await db.query(
            `SELECT
                customer_id,
                first_name,
                last_name,
                email,
                phone,
                address,
                city,
                state,
                pincode,
                created_at
             FROM customers
             ORDER BY customer_id DESC`
        );

        res.status(200).json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Failed to fetch customers',
            error: error.message
        });
    }
});


// ========================================
// GET CUSTOMER BY ID
// ========================================

router.get('/:id', authenticateToken, async function (req, res) {

    const customerId = Number(req.params.id);

    if (!Number.isInteger(customerId) || customerId <= 0) {
        return res.status(400).json({
            message: 'Invalid customer ID'
        });
    }

    // Admin can access any customer.
    // Customer can access only their own record.

    if (!isAdminOrOwnCustomer(req, customerId)) {
        return res.status(403).json({
            message: 'You are not allowed to access this customer'
        });
    }

    try {

        const [rows] = await db.query(
            `SELECT
                customer_id,
                first_name,
                last_name,
                email,
                phone,
                address,
                city,
                state,
                pincode,
                created_at
             FROM customers
             WHERE customer_id = ?`,
            [customerId]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        res.status(200).json(rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Failed to fetch customer',
            error: error.message
        });
    }
});


// ========================================
// CREATE CUSTOMER
// ========================================

router.post('/', authenticateToken, async function (req, res) {

    const {
        first_name,
        last_name,
        email,
        phone,
        password,
        address,
        city,
        state,
        pincode
    } = req.body;

    try {

        const [result] = await db.query(
            `INSERT INTO customers
            (
                first_name,
                last_name,
                email,
                phone,
                password,
                address,
                city,
                state,
                pincode
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                first_name,
                last_name,
                email,
                phone,
                passwordHash,
                address,
                city,
                state,
                pincode
            ]
        );

        res.status(201).json({
            message: 'Customer created successfully',
            customer_id: result.insertId
        });

    } catch (error) {

        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(400).json({
                message: 'Email or phone number already exists'
            });
        }

        res.status(500).json({
            message: 'Failed to create customer',
            error: error.message
        });
    }
});


// ========================================
// UPDATE CUSTOMER
// ========================================

const editableCustomerFields = [
    'first_name',
    'last_name',
    'email',
    'phone',
    'address',
    'city',
    'state',
    'pincode'
];


// ========================================
// PUT: UPDATE ALL CUSTOMER DETAILS
// ========================================

router.put('/:id', authenticateToken, async function (req, res) {

    const customerId = Number(req.params.id);

    if (!Number.isInteger(customerId) || customerId <= 0) {
        return res.status(400).json({
            message: 'Invalid customer ID'
        });
    }

    // Admin can update any customer.
    // Customer can update only their own record.

    if (!isAdminOrOwnCustomer(req, customerId)) {
        return res.status(403).json({
            message: 'You are not authorized to update this customer'
        });
    }

    const suppliedFields = Object.keys(req.body);

    if (suppliedFields.includes('password')) {
        return res.status(400).json({
            message: 'Password cannot be updated using this endpoint'
        });
    }

    const hasInvalidField = suppliedFields.some(
        field => !editableCustomerFields.includes(field)
    );

    if (hasInvalidField) {
        return res.status(400).json({
            message: 'Request contains unsupported fields'
        });
    }

    const missingFields = editableCustomerFields.filter(
        field =>
            !Object.prototype.hasOwnProperty.call(req.body, field) ||
            typeof req.body[field] !== 'string' ||
            !req.body[field].trim()
    );

    if (missingFields.length > 0) {
        return res.status(400).json({
            message: 'All customer fields are required for PUT',
            missingFields
        });
    }

    try {

        const {
            first_name,
            last_name,
            email,
            phone,
            address,
            city,
            state,
            pincode
        } = req.body;

        const [result] = await db.query(
            `UPDATE customers
             SET first_name = ?,
                 last_name = ?,
                 email = ?,
                 phone = ?,
                 address = ?,
                 city = ?,
                 state = ?,
                 pincode = ?
             WHERE customer_id = ?`,
            [
                first_name.trim(),
                last_name.trim(),
                email.trim(),
                phone.trim(),
                address.trim(),
                city.trim(),
                state.trim(),
                pincode.trim(),
                customerId
            ]
        );

        if (result.affectedRows === 0) {

            const [rows] = await db.query(
                'SELECT customer_id FROM customers WHERE customer_id = ?',
                [customerId]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    message: 'Customer not found'
                });
            }
        }

        return res.status(200).json({
            message: 'Customer details updated successfully'
        });

    } catch (error) {

        console.error(
            'PUT customer update failed:',
            error.code || error.message
        );

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email or phone number already exists'
            });
        }

        return res.status(500).json({
            message: 'Failed to update customer'
        });
    }
});


// ========================================
// PATCH: UPDATE SELECTED CUSTOMER FIELDS
// ========================================

router.patch('/:id', authenticateToken, async function (req, res) {

    const customerId = Number(req.params.id);

    if (!Number.isInteger(customerId) || customerId <= 0) {
        return res.status(400).json({
            message: 'Invalid customer ID'
        });
    }

    // Admin can update any customer.
    // Customer can update only their own record.

    if (!isAdminOrOwnCustomer(req, customerId)) {
        return res.status(403).json({
            message: 'You are not authorized to update this customer'
        });
    }

    const suppliedFields = Object.keys(req.body);

    if (suppliedFields.includes('password')) {
        return res.status(400).json({
            message: 'Password cannot be updated using this endpoint'
        });
    }

    const hasInvalidField = suppliedFields.some(
        field => !editableCustomerFields.includes(field)
    );

    if (hasInvalidField) {
        return res.status(400).json({
            message: 'Request contains unsupported fields'
        });
    }

    if (suppliedFields.length === 0) {
        return res.status(400).json({
            message: 'Provide at least one field to update'
        });
    }

    for (const field of suppliedFields) {

        if (
            typeof req.body[field] !== 'string' ||
            !req.body[field].trim()
        ) {
            return res.status(400).json({
                message: `${field} must be a non-empty string`
            });
        }
    }

    try {

        const setClause = suppliedFields
            .map(field => `\`${field}\` = ?`)
            .join(', ');

        const values = suppliedFields.map(
            field => req.body[field].trim()
        );

        values.push(customerId);

        const [result] = await db.query(
            `UPDATE customers
             SET ${setClause}
             WHERE customer_id = ?`,
            values
        );

        if (result.affectedRows === 0) {

            const [rows] = await db.query(
                'SELECT customer_id FROM customers WHERE customer_id = ?',
                [customerId]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    message: 'Customer not found'
                });
            }
        }

        return res.status(200).json({
            message: 'Customer details updated successfully',
            updatedFields: suppliedFields
        });

    } catch (error) {

        console.error(
            'PATCH customer update failed:',
            error.code || error.message
        );

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email or phone number already exists'
            });
        }

        return res.status(500).json({
            message: 'Failed to update customer'
        });
    }
});


// ========================================
// DELETE CUSTOMER
// ========================================

router.delete('/:id', authenticateToken, async function (req, res) {

    const customerId = Number(req.params.id);

    if (!Number.isInteger(customerId) || customerId <= 0) {
        return res.status(400).json({
            message: 'Invalid customer ID'
        });
    }

    // Admin can delete any customer.
    // Customer can delete only their own account.

    if (!isAdminOrOwnCustomer(req, customerId)) {
        return res.status(403).json({
            message: 'You are not allowed to delete this customer'
        });
    }

    try {

        const [result] = await db.query(
            'DELETE FROM customers WHERE customer_id = ?',
            [customerId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        return res.status(200).json({
            message: 'Customer deleted successfully',
            customer_id: customerId
        });

    } catch (error) {

        console.error('Customer deletion failed:', error);

        return res.status(500).json({
            message: 'Failed to delete customer',
            error: error.message,
            code: error.code
        });
    }
});


module.exports = router;
