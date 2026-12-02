-- Fictional sample data for student practice.
-- All seeded customer accounts use password Student@123 (bcrypt hash).
-- Run ecommerce_schema.sql first.
USE ecommerce_testing;
SET FOREIGN_KEY_CHECKS=0;
TRUNCATE TABLE cart_items;
TRUNCATE TABLE carts;
TRUNCATE TABLE order_items;
TRUNCATE TABLE payments;
TRUNCATE TABLE orders;
TRUNCATE TABLE products;
TRUNCATE TABLE customers;
TRUNCATE TABLE categories;
SET FOREIGN_KEY_CHECKS=1;

INSERT INTO `categories` (`category_id`,`category_name`,`description`,`created_at`) VALUES
(1,'Electronics','Electronic devices and accessories','2026-09-20 12:37:47'),
(2,'Clothing','Men and women clothing','2026-09-20 12:37:47'),
(3,'Books','Books and educational material','2026-09-20 12:37:47'),
(4,'Home Appliances','Appliances for home use','2026-09-20 12:37:47'),
(5,'Furniture','Home and office furniture','2026-09-20 12:37:47'),
(6,'Fashion','Ladies Fashion','2026-09-20 14:28:18'),
(7,'Child','Kids','2026-09-20 14:35:08'),
(9,'Sports','All Sports','2026-09-20 14:36:16'),
(13,'IT Products','All IT Products','2026-09-30 03:26:52');

INSERT INTO `customers` (`customer_id`,`first_name`,`last_name`,`email`,`phone`,`password`,`address`,`city`,`state`,`pincode`,`created_at`) VALUES
(1,'Test','Customer01','customer01@example.test','9000000001','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 1','Pune','Maharashtra','411001','2026-09-20 12:40:37'),
(2,'Test','Customer02','customer02@example.test','9000000002','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 2','Pune','Maharashtra','411001','2026-09-20 12:40:37'),
(3,'Test','Customer03','customer03@example.test','9000000003','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 3','Mumbai','Maharashtra','400001','2026-09-20 12:40:37'),
(4,'Test','Customer04','customer04@example.test','9000000004','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 4','Nagpur','Maharashtra','440001','2026-09-20 12:40:37'),
(5,'Test','Customer05','customer05@example.test','9000000005','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 5','Nashik','Maharashtra','422001','2026-09-20 12:40:37'),
(7,'Test','Customer07','customer07@example.test','9000000007','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 7','Pune','Maharashtra','411001','2026-09-20 12:40:37'),
(10,'Test','Customer10','customer10@example.test','9000000010','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 10','Pune','Maharashtra','411001','2026-09-20 12:40:37'),
(11,'Test','Customer11','customer11@example.test','9000000011','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(12,'Test','Customer12','customer12@example.test','9000000012','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(13,'Test','Customer13','customer13@example.test','9000000013','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(14,'Test','Customer14','customer14@example.test','9000000014','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 14','Pune','Maharashtra','411001','2026-09-20 12:40:37'),
(16,'Test','Customer16','customer16@example.test','9000000016','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm','Test Lane 16','Parbhani','Maharashtra','431401','2026-09-20 12:40:37'),
(19,'Test','Customer19','customer19@example.test','9000000019','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(20,'Test','Customer20','customer20@example.test','9000000020','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(21,'Test','Customer21','customer21@example.test','9000000021','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(22,'Test','Customer22','customer22@example.test','9000000022','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(23,'Test','Customer23','customer23@example.test','9000000023','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37'),
(24,'Test','Customer24','customer24@example.test','9000000024','$2b$10$xCFzzat/OkOaAgriWO6XQuZfkTRx3w/F0/9yGRrmjC27c47goYKtm',NULL,NULL,NULL,NULL,'2026-09-20 12:40:37');

INSERT INTO `products` (`product_id`,`category_id`,`product_name`,`description`,`price`,`stock_quantity`,`status`,`created_at`) VALUES
(1,1,'iPhone 15','Apple smartphone',50000,20,'ACTIVE','2026-09-20 12:38:49'),
(2,1,'Samsung Galaxy S24','Samsung smartphone',65000,15,'ACTIVE','2026-09-20 12:38:49'),
(3,1,'Logitech Wireless Mouse','Wireless computer mouse',1500,50,'ACTIVE','2026-09-20 12:38:49'),
(4,1,'Sony Headphones','Wireless noise cancelling headphones',8000,25,'ACTIVE','2026-09-20 12:38:49'),
(5,2,'Men T-Shirt','Cotton round neck T-Shirt',999,100,'ACTIVE','2026-09-20 12:38:49'),
(6,2,'Women Jeans','Slim fit denim jeans',1999,60,'ACTIVE','2026-09-20 12:38:49'),
(7,3,'Software Testing Book','Software testing fundamentals',750,30,'ACTIVE','2026-09-20 12:38:49'),
(8,3,'SQL for Testers','Practical SQL testing guide',850,40,'ACTIVE','2026-09-20 12:38:49'),
(9,4,'Philips Mixer Grinder','750W kitchen mixer grinder',4500,20,'ACTIVE','2026-09-20 12:38:49'),
(10,5,'Office Chair','Ergonomic office chair',7500,10,'ACTIVE','2026-09-20 12:38:49');

INSERT INTO `carts` (`cart_id`,`customer_id`,`status`,`created_at`) VALUES
(1,10,'ACTIVE','2026-09-21 05:44:39'),
(2,11,'ACTIVE','2026-09-22 02:23:46'),
(3,16,'ACTIVE','2026-09-29 03:45:08'),
(4,7,'ACTIVE','2026-12-01 13:42:10');

INSERT INTO `cart_items` (`cart_item_id`,`cart_id`,`product_id`,`quantity`,`unit_price`) VALUES
(6,2,10,1,7500),
(7,2,6,1,1999),
(14,1,9,1,4500),
(16,1,4,1,8000),
(17,1,1,6,50000),
(20,4,10,3,7500);

-- No order, order_items, or payment rows existed in the source backup.
-- Those tables are intentionally empty for student exercises.
ALTER TABLE categories AUTO_INCREMENT=14;
ALTER TABLE customers AUTO_INCREMENT=25;
ALTER TABLE products AUTO_INCREMENT=11;
ALTER TABLE carts AUTO_INCREMENT=5;
ALTER TABLE cart_items AUTO_INCREMENT=21;
