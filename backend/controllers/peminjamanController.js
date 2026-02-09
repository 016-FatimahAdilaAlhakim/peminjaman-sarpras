const db = require('../config/db');

// Get All Peminjaman (Admin: All, User: Own)
exports.getAllPeminjaman = async (req, res) => {
    try {
        let query = `
            SELECT p.*, u.fullname as user_name, pr.name as prasarana_name 
            FROM peminjaman p
            JOIN users u ON p.user_id = u.id
            JOIN prasarana pr ON p.prasarana_id = pr.id
        `;
        let params = [];

        // Kalau bukan admin, hanya bisa lihat punya sendiri
        if (req.user.role !== 'admin') {
            query += ' WHERE p.user_id = ?';
            params.push(req.user.id);
        }

        query += ' ORDER BY p.created_at DESC';

        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Get Peminjaman by ID
exports.getPeminjamanById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query(`
            SELECT p.*, u.fullname as user_name, pr.name as prasarana_name 
            FROM peminjaman p
            JOIN users u ON p.user_id = u.id
            JOIN prasarana pr ON p.prasarana_id = pr.id
            WHERE p.id = ?
        `, [id]);

        if (rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });

        // Cek akses: Admin atau Pemilik data
        if (req.user.role !== 'admin' && rows[0].user_id !== req.user.id) {
            return res.status(403).json({ message: 'Akses ditolak' });
        }

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Create Peminjaman (User/Admin)
exports.createPeminjaman = async (req, res) => {
    const { prasarana_id, start_date, end_date, reason } = req.body;
    const user_id = req.user.id;

    try {
        // Cek stok dulu
        const [items] = await db.query('SELECT stock FROM prasarana WHERE id = ?', [prasarana_id]);
        if (items.length === 0) return res.status(404).json({ message: 'Barang tidak ditemukan' });
        if (items[0].stock <= 0) return res.status(400).json({ message: 'Stok barang habis' });

        await db.query('INSERT INTO peminjaman (user_id, prasarana_id, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?, ?)',
            [user_id, prasarana_id, start_date, end_date, reason, 'pending']);

        res.status(201).json({ message: 'Pengajuan peminjaman berhasil dibuat, menunggu persetujuan admin' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Update Status Peminjaman (Admin only)
// Status: approved, rejected, returned
exports.updateStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!['approved', 'rejected', 'returned'].includes(status)) {
        return res.status(400).json({ message: 'Status tidak valid' });
    }

    try {
        // Ambil data peminjaman untuk tahu prasarana_id
        const [loans] = await db.query('SELECT prasarana_id, status FROM peminjaman WHERE id = ?', [id]);
        if (loans.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });

        const loan = loans[0];
        const prasarana_id = loan.prasarana_id;
        const currentStatus = loan.status;

        // Logic stock
        if (status === 'approved' && currentStatus !== 'approved') {
            // Cek stok lagi sebelum approve
            const [items] = await db.query('SELECT stock FROM prasarana WHERE id = ?', [prasarana_id]);
            if (items.length === 0 || items[0].stock <= 0) {
                return res.status(400).json({ message: 'Gagal approve: Stok habis' });
            }
            // Kurangi stok
            await db.query('UPDATE prasarana SET stock = stock - 1 WHERE id = ?', [prasarana_id]);
        } else if (status === 'returned' && currentStatus === 'approved') {
            // Tambah stok
            await db.query('UPDATE prasarana SET stock = stock + 1 WHERE id = ?', [prasarana_id]);
        }

        await db.query('UPDATE peminjaman SET status = ? WHERE id = ?', [status, id]);

        res.json({ message: `Status peminjaman berhasil diubah menjadi ${status}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

// Batalkan Peminjaman (User hanya bisa kalau masih pending)
exports.cancelPeminjaman = async (req, res) => {
    const { id } = req.params;
    const user_id = req.user.id;

    try {
        // Cek status dulu
        const [rows] = await db.query('SELECT * FROM peminjaman WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });

        const loan = rows[0];

        if (loan.user_id !== user_id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Akses ditolak' });
        }

        if (loan.status !== 'pending') {
            return res.status(400).json({ message: 'Peminjaman tidak bisa dibatalkan karena sudah diproses' });
        }

        await db.query('DELETE FROM peminjaman WHERE id = ?', [id]);
        res.json({ message: 'Peminjaman berhasil dibatalkan' });
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};
