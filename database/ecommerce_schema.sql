-- Ecommerce Testing Application schema (MySQL 8.0+)
-- Run this file first. It recreates the tables in ecommerce_testing.
CREATE DATABASE IF NOT EXISTS ecommerce_testing DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE ecommerce_testing;
SET FOREIGN_KEY_CHECKS=0;
DROP TABLE IF EXISTS cart_items, order_items, payments, orders, carts, products, customers, categories;
SET FOREIGN_KEY_CHECKS=1;

CREATE TABLE categories (
 category_id int NOT NULL AUTO_INCREMENT, category_name varchar(100) NOT NULL,
 description varchar(255) DEFAULT NULL, created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (category_id), UNIQUE KEY category_name (category_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE customers (
 customer_id int NOT NULL AUTO_INCREMENT, first_name varchar(50) NOT NULL, last_name varchar(50) NOT NULL,
 email varchar(100) NOT NULL, phone varchar(15) NOT NULL, password varchar(255) NOT NULL,
 address varchar(255) DEFAULT NULL, city varchar(50) DEFAULT NULL, state varchar(50) DEFAULT NULL,
 pincode varchar(10) DEFAULT NULL, created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (customer_id), UNIQUE KEY email (email), UNIQUE KEY phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE products (
 product_id int NOT NULL AUTO_INCREMENT, category_id int NOT NULL, product_name varchar(150) NOT NULL,
 description text, price decimal(10,2) NOT NULL, stock_quantity int NOT NULL DEFAULT '0',
 status varchar(20) NOT NULL DEFAULT 'ACTIVE', created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (product_id), KEY fk_product_category (category_id),
 CONSTRAINT fk_product_category FOREIGN KEY (category_id) REFERENCES categories(category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE carts (
 cart_id int NOT NULL AUTO_INCREMENT, customer_id int NOT NULL, status varchar(20) NOT NULL DEFAULT 'ACTIVE',
 created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (cart_id), KEY fk_cart_customer (customer_id),
 CONSTRAINT fk_cart_customer FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE cart_items (
 cart_item_id int NOT NULL AUTO_INCREMENT, cart_id int NOT NULL, product_id int NOT NULL,
 quantity int NOT NULL, unit_price decimal(10,2) NOT NULL, PRIMARY KEY (cart_item_id),
 UNIQUE KEY uq_cart_product (cart_id,product_id), KEY fk_cart_item_product (product_id),
 CONSTRAINT fk_cart_item_cart FOREIGN KEY (cart_id) REFERENCES carts(cart_id),
 CONSTRAINT fk_cart_item_product FOREIGN KEY (product_id) REFERENCES products(product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE orders (
 order_id int NOT NULL AUTO_INCREMENT, customer_id int NOT NULL, order_date timestamp NULL DEFAULT CURRENT_TIMESTAMP,
 subtotal decimal(10,2) NOT NULL, tax_amount decimal(10,2) NOT NULL DEFAULT '0.00',
 total_amount decimal(10,2) NOT NULL, status varchar(30) NOT NULL DEFAULT 'PLACED',
 PRIMARY KEY (order_id), KEY fk_order_customer (customer_id),
 CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE order_items (
 order_item_id int NOT NULL AUTO_INCREMENT, order_id int NOT NULL, product_id int NOT NULL,
 quantity int NOT NULL, unit_price decimal(10,2) NOT NULL, total_price decimal(10,2) NOT NULL,
 PRIMARY KEY (order_item_id), KEY fk_order_item_order (order_id), KEY fk_order_item_product (product_id),
 CONSTRAINT fk_order_item_order FOREIGN KEY (order_id) REFERENCES orders(order_id),
 CONSTRAINT fk_order_item_product FOREIGN KEY (product_id) REFERENCES products(product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE payments (
 payment_id int NOT NULL AUTO_INCREMENT, order_id int NOT NULL, payment_method varchar(30) NOT NULL,
 payment_amount decimal(10,2) NOT NULL, payment_status varchar(30) NOT NULL DEFAULT 'PENDING',
 transaction_reference varchar(100) DEFAULT NULL, payment_date timestamp NULL DEFAULT NULL,
 PRIMARY KEY (payment_id), UNIQUE KEY transaction_reference (transaction_reference),
 KEY fk_payment_order (order_id),
 CONSTRAINT fk_payment_order FOREIGN KEY (order_id) REFERENCES orders(order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
