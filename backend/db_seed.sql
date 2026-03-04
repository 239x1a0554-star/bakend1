-- Create database and tables for the app and insert dummy data
CREATE DATABASE IF NOT EXISTS somu;
USE somu;

-- Providers table
DROP TABLE IF EXISTS providers;
CREATE TABLE providers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

-- Users (customers)
DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

-- Bookings
DROP TABLE IF EXISTS bookings;
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_type VARCHAR(255) NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status VARCHAR(50) NOT NULL,
  provider_id INT DEFAULT NULL,
  customer_id INT DEFAULT NULL,
  FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE SET NULL,
  FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Reviews
DROP TABLE IF EXISTS reviews;
CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  provider_id INT NOT NULL,
  user_id INT DEFAULT NULL,
  rating INT NOT NULL,
  review_text TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Insert dummy providers
INSERT INTO providers (name) VALUES
  ('Provider A'),
  ('Provider B'),
  ('Provider C');

-- Insert dummy users/customers
INSERT INTO users (name) VALUES
  ('Alice'),
  ('Bob'),
  ('Carol');

-- Insert dummy bookings
INSERT INTO bookings (service_type, booking_date, booking_time, status, provider_id, customer_id) VALUES
  ('Cleaning', '2026-03-01', '09:00:00', 'completed', 1, 1),
  ('Plumbing', '2026-03-02', '14:00:00', 'scheduled', 2, 2),
  ('Electrical', '2026-03-03', '11:30:00', 'cancelled', 3, 3);

-- Insert dummy reviews
INSERT INTO reviews (booking_id, provider_id, user_id, rating, review_text) VALUES
  (1, 1, 1, 5, 'Excellent service'),
  (2, 2, 2, 4, 'Good, on time'),
  (3, 3, 3, 2, 'Did not meet expectations');

-- Quick checks
SELECT 'seed_complete' AS status, COUNT(*) AS providers FROM providers;
