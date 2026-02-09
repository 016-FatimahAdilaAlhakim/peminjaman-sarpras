-- Database for School Infrastructure Borrowing System

CREATE DATABASE IF NOT EXISTS peminjaman_sarpras;
USE peminjaman_sarpras;

-- Users Table
-- Roles: 'admin', 'siswa'
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'siswa') NOT NULL DEFAULT 'siswa',
    fullname VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Prasarana (Infrastructure) Table
CREATE TABLE IF NOT EXISTS prasarana (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    stock INT NOT NULL DEFAULT 0,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Peminjaman (Loans) Table
-- Status: 'pending', 'approved', 'rejected', 'returned'
CREATE TABLE IF NOT EXISTS peminjaman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    prasarana_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('pending', 'approved', 'rejected', 'returned') DEFAULT 'pending',
    reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (prasarana_id) REFERENCES prasarana(id) ON DELETE CASCADE
);

-- Pengumuman (Announcements) Table
CREATE TABLE IF NOT EXISTS pengumuman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert User Admin (Password: admin123) - hashed using bcrypt (example hash)
-- You may need to generate a real hash in your code if this doesn't work, 
-- but for initialization we can insert a known hash or handle it in seeding.
-- For now, let's insert a default admin.
-- Password 'admin123' hash defaults to roughly: $2b$10$X7.... (will be handled by seed script or manual register first)
-- Let's just create the tables.
