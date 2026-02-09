const db = require('../config/db');

// Get Dashboard Stats (Admin)
exports.getDashboardStats = async (req, res) => {
    try {
        // Hitung total user
        const [userCount] = await db.query('SELECT COUNT(*) as total FROM users');

        // Hitung total prasarana
        const [prasaranaCount] = await db.query('SELECT COUNT(*) as total FROM prasarana');

        // Hitung total peminjaman
        const [peminjamanCount] = await db.query('SELECT COUNT(*) as total FROM peminjaman');

        // Hitung peminjaman by status
        const [peminjamanStatus] = await db.query(`
            SELECT status, COUNT(*) as count 
            FROM peminjaman 
            GROUP BY status
        `);

        // Format data status
        const statusCounts = {
            pending: 0,
            approved: 0,
            rejected: 0,
            returned: 0
        };

        peminjamanStatus.forEach(row => {
            statusCounts[row.status] = row.count;
        });

        res.json({
            users: userCount[0].total,
            prasarana: prasaranaCount[0].total,
            peminjaman: peminjamanCount[0].total,
            peminjaman_by_status: statusCounts
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};
