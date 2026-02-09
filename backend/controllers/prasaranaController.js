const db = require('../config/db');

// Get All Prasarana (Public/Auth User)
exports.getAllPrasarana = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM prasarana');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Get Prasarana by ID
exports.getPrasaranaById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM prasarana WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Create Prasarana (Admin)
exports.createPrasarana = async (req, res) => {
    const { name, description, stock } = req.body;
    // Jika ada file upload, ambil path-nya
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        await db.query('INSERT INTO prasarana (name, description, stock, image_url) VALUES (?, ?, ?, ?)',
            [name, description, stock, image_url]);
        res.status(201).json({ message: 'Prasarana berhasil ditambahkan' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Update Prasarana (Admin)
exports.updatePrasarana = async (req, res) => {
    const { id } = req.params;
    const { name, description, stock } = req.body;
    let image_url = req.body.image_url; // Kalau tidak upload baru, pakai yang lama (dikirim dari FE atau logic lain)

    if (req.file) {
        image_url = `/uploads/${req.file.filename}`;
    }

    try {
        await db.query('UPDATE prasarana SET name = ?, description = ?, stock = ?, image_url = ? WHERE id = ?',
            [name, description, stock, image_url, id]);
        res.json({ message: 'Prasarana berhasil diupdate' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Delete Prasarana (Admin)
exports.deletePrasarana = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM prasarana WHERE id = ?', [id]);
        res.json({ message: 'Prasarana berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};
