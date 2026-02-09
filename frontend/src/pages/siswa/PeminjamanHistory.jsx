import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const SiswaPeminjamanHistory = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLoans = async () => {
        try {
            const response = await api.get('/peminjaman');
            setLoans(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLoans();
    }, []);

    const handleCancel = async (id) => {
        if (window.confirm('Batalkan pengajuan ini?')) {
            try {
                await api.delete(`/peminjaman/${id}`);
                fetchLoans();
            } catch (error) {
                alert('Gagal membatalkan peminjaman');
            }
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'approved': return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Disetujui</span>;
            case 'rejected': return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">Ditolak</span>;
            case 'pending': return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Menunggu</span>;
            case 'returned': return <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Dikembalikan</span>;
            default: return status;
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Riwayat Peminjaman Saya</h2>

            <div className="bg-white overflow-hidden shadow-sm rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Barang</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alasan</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {loans.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">Belum ada riwayat peminjaman</td>
                            </tr>
                        ) : (
                            loans.map((loan) => (
                                <tr key={loan.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{loan.prasarana_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div className="flex flex-col">
                                            <span>Mulai: {new Date(loan.start_date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                                            <span>Selesai: {new Date(loan.end_date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{loan.reason}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {getStatusBadge(loan.status)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {loan.status === 'pending' && (
                                            <button onClick={() => handleCancel(loan.id)} className="text-red-600 hover:text-red-900">
                                                Batalkan
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SiswaPeminjamanHistory;
