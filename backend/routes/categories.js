const express = require('express');
const db = require('../db');
const authenticateToken =
    require('../middleware/authenticateToken');

const router = express.Router();


// ========================================
// GET ALL CATEGORIES
// ========================================

router.get('/', async function (req, res) {

    try {

        const [rows] = await db.query(
            `SELECT
                category_id,
                category_name,
                description,
                created_at
             FROM categories
             ORDER BY category_id DESC`
        );

        res.status(200).json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Failed to fetch categories',
            error: error.message
        });
    }
});


// ========================================
// CREATE CATEGORY
// ========================================

router.post('/', authenticateToken, async function (req, res) {

    const {
        category_name,
        description
    } = req.body;

    try {

        const [result] = await db.query(
            `INSERT INTO categories
            (
                category_name,
                description
            )
            VALUES (?, ?)`,
            [
                category_name,
                description
            ]
        );

        res.status(201).json({
            message: 'Category created successfully',
            category_id: result.insertId
        });

    } catch (error) {

        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                message: 'Category already exists'
            });
        }

        res.status(500).json({
            message: 'Failed to create category',
            error: error.message
        });
    }
});


// ========================================
// UPDATE CATEGORY
// ========================================

router.put('/:id', authenticateToken, async function (req, res) {

    const categoryId = req.params.id;

    const {
        category_name,
        description
    } = req.body;

    try {

        const [result] = await db.query(
            `UPDATE categories
             SET
                 category_name = ?,
                 description = ?
             WHERE category_id = ?`,
            [
                category_name,
                description,
                categoryId
            ]
        );

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: 'Category not found'
            });
        }

        res.status(200).json({
            message: 'Category updated successfully'
        });

    } catch (error) {

        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                message: 'Category already exists'
            });
        }

        res.status(500).json({
            message: 'Failed to update category',
            error: error.message
        });
    }
});


// ========================================
// DELETE CATEGORY
// ========================================

router.delete('/:id', authenticateToken, async function (req, res) {

    const categoryId = req.params.id;

    try {

        const [result] = await db.query(
            `DELETE FROM categories
             WHERE category_id = ?`,
            [categoryId]
        );

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: 'Category not found'
            });
        }

        res.status(200).json({
            message: 'Category deleted successfully'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Failed to delete category',
            error: error.message
        });
    }
});


module.exports = router;