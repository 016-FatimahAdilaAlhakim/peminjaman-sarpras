import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaBox, FaClipboardList, FaCheckCircle, FaClock } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const SiswaDashboard = () => {
    const [stats, setStats] = useState({
        pending: 0,
        approved: 0,
        returned: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Karena endpoint dashboard stats admin belum tentu bisa dipakai user biasa (restricted),
        // kita hitung manual dari API peminjaman user
        const fetchStats = async () => {
            try {
                const response = await api.get('/peminjaman');
                const loans = response.data;

                const newStats = {
                    pending: loans.filter(l => l.status === 'pending').length,
                    approved: loans.filter(l => l.status === 'approved').length,
                    returned: loans.filter(l => l.status === 'returned').length,
                };
                setStats(newStats);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Siswa</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500 flex items-center">
                    <div className="p-3 bg-yellow-100 rounded-full mr-4 text-yellow-600">
                        <FaClock size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Menunggu Persetujuan</p>
                        <h3 className="text-2xl font-bold">{stats.pending}</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex items-center">
                    <div className="p-3 bg-green-100 rounded-full mr-4 text-green-600">
                        <FaCheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Sedang Dipinjam</p>
                        <h3 className="text-2xl font-bold">{stats.approved}</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full mr-4 text-blue-600">
                        <FaClipboardList size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Dikembalikan</p>
                        <h3 className="text-2xl font-bold">{stats.returned}</h3>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-school-navy to-school-blue rounded-lg p-8 text-white shadow-lg">
                <h3 className="text-xl font-bold mb-2">Selamat Datang di Sistem Peminjaman Sarpras</h3>
                <p className="mb-6 opacity-90">Silahkan ajukan peminjaman barang untuk keperluan kegiatan sekolah.</p>
                <Link to="/siswa/prasarana" className="bg-white text-school-navy px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition duration-300">
                    Mulai Peminjaman
                </Link>
            </div>
        </div>
    );
};

export default SiswaDashboard;
