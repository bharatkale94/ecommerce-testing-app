const express = require('express');
const db = require('../db');
const authenticateToken =
    require('../middleware/authenticateToken');

const router = express.Router();


// ========================================
// AUTHENTICATION CHECK
// ========================================

// function requireLogin(req, res, next) {

//     if (!req.session.customer) {

//         return res.status(401).json({
//             message: 'Please login first'
//         });
//     }

//     next();
// }


// ========================================
// GET / CREATE ACTIVE CART
// ========================================

async function getOrCreateCart(customerId) {

    // Check whether customer already has
    // an active cart

    const [carts] = await db.query(
        `SELECT
            cart_id,
            customer_id,
            status,
            created_at
         FROM carts
         WHERE customer_id = ?
           AND status = 'ACTIVE'
         LIMIT 1`,
        [customerId]
    );


    if (carts.length > 0) {

        return carts[0].cart_id;
    }


    // Create a new cart

    const [result] = await db.query(
        `INSERT INTO carts
        (
            customer_id,
            status
        )
        VALUES (?, 'ACTIVE')`,
        [customerId]
    );


    return result.insertId;
}


// ========================================
// ADD PRODUCT TO CART
// ========================================

router.post('/add', authenticateToken, async function (req, res) {

const customerId = req.user.customer_id;

    const {
        product_id,
        quantity
    } = req.body;


    try {

        // Validate quantity

        if (!quantity || quantity <= 0) {

            return res.status(400).json({
                message: 'Quantity must be greater than 0'
            });
        }


        // Find product

        const [products] = await db.query(
            `SELECT
                product_id,
                product_name,
                price,
                stock_quantity,
                status
             FROM products
             WHERE product_id = ?`,
            [product_id]
        );


        if (products.length === 0) {

            return res.status(404).json({
                message: 'Product not found'
            });
        }


        const product = products[0];


        // Check product status

        if (product.status !== 'ACTIVE') {

            return res.status(400).json({
                message: 'Product is not available'
            });
        }


        // Check stock

        if (product.stock_quantity < quantity) {

            return res.status(400).json({
                message: 'Insufficient stock'
            });
        }


        // Get customer's cart

        const cartId =
            await getOrCreateCart(customerId);


        // Check whether product already
        // exists in cart

        const [existingItems] = await db.query(
            `SELECT
                cart_item_id,
                quantity
             FROM cart_items
             WHERE cart_id = ?
               AND product_id = ?`,
            [
                cartId,
                product_id
            ]
        );


        if (existingItems.length > 0) {

            const newQuantity =
                existingItems[0].quantity + quantity;


            // Validate total quantity against stock

            if (newQuantity > product.stock_quantity) {

                return res.status(400).json({
                    message: 'Requested quantity exceeds available stock'
                });
            }


            await db.query(
                `UPDATE cart_items
                 SET
                     quantity = ?,
                     unit_price = ?
                 WHERE cart_item_id = ?`,
                [
                    newQuantity,
                    product.price,
                    existingItems[0].cart_item_id
                ]
            );


        } else {

            // Add new product to cart

            await db.query(
                `INSERT INTO cart_items
                (
                    cart_id,
                    product_id,
                    quantity,
                    unit_price
                )
                VALUES (?, ?, ?, ?)`,
                [
                    cartId,
                    product_id,
                    quantity,
                    product.price
                ]
            );
        }


        res.status(201).json({

            message: 'Product added to cart',

            cart_id: cartId,

            product_id: product.product_id,

            product_name: product.product_name,

            quantity: quantity

        });


    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: 'Failed to add product to cart',

            error: error.message

        });
    }
});


// ========================================
// VIEW CURRENT CUSTOMER CART
// ========================================

router.get('/', authenticateToken, async function (req, res) {

const customerId = req.user.customer_id;


    try {

        const [rows] = await db.query(
            `SELECT
                ca.cart_id,
                ca.customer_id,
                ci.cart_item_id,
                p.product_id,
                p.product_name,
                p.description,
                ci.quantity,
                ci.unit_price,
                (ci.quantity * ci.unit_price) AS item_total
             FROM carts ca
             INNER JOIN cart_items ci
                 ON ca.cart_id = ci.cart_id
             INNER JOIN products p
                 ON ci.product_id = p.product_id
             WHERE ca.customer_id = ?
               AND ca.status = 'ACTIVE'
             ORDER BY ci.cart_item_id DESC`,
            [customerId]
        );


        res.status(200).json(rows);


    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: 'Failed to fetch cart',

            error: error.message

        });
    }
});


// ========================================
// REMOVE PRODUCT FROM CART
// ========================================

router.delete(
    '/remove/:cartItemId',
    authenticateToken,
    async function (req, res) {

const customerId = req.user.customer_id;

        const cartItemId =
            req.params.cartItemId;


        try {

            // Delete only if the cart item belongs
            // to the logged-in customer's cart

            const [result] = await db.query(
                `DELETE ci
                 FROM cart_items ci
                 INNER JOIN carts ca
                     ON ci.cart_id = ca.cart_id
                 WHERE ci.cart_item_id = ?
                   AND ca.customer_id = ?
                   AND ca.status = 'ACTIVE'`,
                [
                    cartItemId,
                    customerId
                ]
            );


            if (result.affectedRows === 0) {

                return res.status(404).json({
                    message: 'Cart item not found'
                });
            }


            res.status(200).json({

                message: 'Product removed from cart'

            });


        } catch (error) {

            console.error(error);

            res.status(500).json({

                message: 'Failed to remove product from cart',

                error: error.message

            });
        }
    }
);


module.exports = router;