const db = require('../config/db');

exports.getAllWalikelas = async (req, res) => {
    try {
        const [rows] = await db.query ('SELECT * FROM walikelas');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

exports.getAllWalikelasById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM walikelas WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server '});
    }
};

exports.createWalikelas = async (req, res) => {
    const { nama_walikelas, kelas } = req.body;
    try {
        await db.query('INSERT INTO walikelas (nama_walikelas, kelas) VALUES (?, ?)', [nama_walikelas, kelas]);
        res.status(201).json({ message: 'nama_walikelas berhasil dibuat' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server'});
    }
};

exports.updateWalikelas = async (req, res) => {
    const { id } = req.params;
    const { nama_walikelas, kelas } = req.body;

    try {
        await db.query('UPDATE walikelas SET nama_walikelas = ?, kelas = ? WHERE id = ?',
            [nama_walikelas, kelas, id]);
        res.json({ message: 'Walikelas berhasil diupdate' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server'});
    }
};

exports.deleteWalikelas = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM walikelas WHERE id = ?' [id]);
        res.json({ message: 'Nama Walikelas berhasil dihapus'})
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server'});
    }
};