const db = require('../config/db');
const bcrypt = require('bcrypt');

// Get all users (Admin only)
// Endpoint: GET /api/users
exports.getAllUsers = async (req, res) => {
    try {
        const [users] = await db.query('SELECT id, username, role, fullname, created_at FROM users');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Get user by ID
// Endpoint: GET /api/users/:id
exports.getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const [users] = await db.query('SELECT id, username, role, fullname, created_at FROM users WHERE id = ?', [id]);
        if (users.length === 0) {
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }
        res.json(users[0]);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Create User (Admin only)
// Endpoint: POST /api/users
exports.createUser = async (req, res) => {
    const { username, password, role, fullname } = req.body;
    try {
        // Cek username duplikat
        const [existing] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Username sudah ada' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await db.query('INSERT INTO users (username, password, role, fullname) VALUES (?, ?, ?, ?)',
            [username, hashedPassword, role, fullname]);

        res.status(201).json({ message: 'User berhasil ditambahkan' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Update User (Admin only)
// Endpoint: PUT /api/users/:id
exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { username, role, fullname, password } = req.body;

    try {
        if (password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            await db.query('UPDATE users SET username = ?, role = ?, fullname = ?, password = ? WHERE id = ?',
                [username, role, fullname, hashedPassword, id]);
        } else {
            await db.query('UPDATE users SET username = ?, role = ?, fullname = ? WHERE id = ?',
                [username, role, fullname, id]);
        }

        res.json({ message: 'User berhasil diupdate' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Delete User (Admin only)
// Endpoint: DELETE /api/users/:id
exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: 'User berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};
