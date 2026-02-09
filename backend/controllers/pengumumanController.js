const db = require('../config/db');

// Get All Pengumuman
exports.getAllPengumuman = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM pengumuman ORDER BY created_at DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Create Pengumuman (Admin)
exports.createPengumuman = async (req, res) => {
    const { title, content } = req.body;
    try {
        await db.query('INSERT INTO pengumuman (title, content) VALUES (?, ?)', [title, content]);
        res.status(201).json({ message: 'Pengumuman berhasil dibuat' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Delete Pengumuman (Admin)
exports.deletePengumuman = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM pengumuman WHERE id = ?', [id]);
        res.json({ message: 'Pengumuman berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};
