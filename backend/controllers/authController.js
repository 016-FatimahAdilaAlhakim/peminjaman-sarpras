const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Login user
// Endpoint: POST /api/auth/login
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Cari user berdasarkan username
        const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);

        if (users.length === 0) {
            return res.status(401).json({ message: 'Username atau password salah' });
        }

        const user = users[0];

        // Cek password simple (untuk tahap awal/development bisa langsung string comparison jika belum di-hash)
        // Namun sebaiknya gunakan bcrypt.compare
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Username atau password salah' });
        }

        // Buat token JWT
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Login berhasil',
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                fullname: user.fullname
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Register user (Optional, buat seeding admin awal)
// Endpoint: POST /api/auth/register
exports.register = async (req, res) => {
    const { username, password, role, fullname } = req.body;

    try {
        // Cek apakah username sudah ada
        const [existingUser] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: 'Username sudah digunakan' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert ke database
        await db.query('INSERT INTO users (username, password, role, fullname) VALUES (?, ?, ?, ?)',
            [username, hashedPassword, role, fullname]);

        res.status(201).json({ message: 'User berhasil didaftarkan' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Get Current User (Me)
// Endpoint: GET /api/auth/me
exports.getMe = async (req, res) => {
    try {
        const [users] = await db.query('SELECT id, username, role, fullname FROM users WHERE id = ?', [req.user.id]);
        if (users.length === 0) {
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }
        res.json(users[0]);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};
