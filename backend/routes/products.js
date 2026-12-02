const express = require('express');
const db = require('../db');

const router = express.Router();


// ========================================
// GET ALL / SEARCH PRODUCTS
// ========================================

router.get('/', async function (req, res) {

    const search =
        req.query.search || '';

    try {

        const [rows] = await db.query(
            `SELECT
                p.product_id,
                p.category_id,
                c.category_name,
                p.product_name,
                p.description,
                p.price,
                p.stock_quantity,
                p.status,
                p.created_at
             FROM products p
             INNER JOIN categories c
                 ON p.category_id = c.category_id
             WHERE
                 p.product_name LIKE ?
                 OR p.description LIKE ?
             ORDER BY p.product_id DESC`,
            [
                `%${search}%`,
                `%${search}%`
            ]
        );

        res.status(200).json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Failed to fetch products',
            error: error.message
        });
    }
});


module.exports = router;