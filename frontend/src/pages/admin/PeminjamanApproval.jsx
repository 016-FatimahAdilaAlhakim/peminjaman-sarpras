import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaCheck, FaTimes } from 'react-icons/fa';

const PeminjamanApproval = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLoans = async () => {
        try {
            const response = await api.get('/peminjaman');
            // Filter only pending
            setLoans(response.data.filter(l => l.status === 'pending'));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLoans();
    }, []);

    const handleAction = async (id, status) => {
        try {
            await api.put(`/peminjaman/${id}/status`, { status });
            fetchLoans();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Gagal memproses peminjaman');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Persetujuan Peminjaman</h2>

            <div className="bg-white overflow-hidden shadow-sm rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Barang</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alasan</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {loans.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">Tidak ada pengajuan pending</td>
                            </tr>
                        ) : (
                            loans.map((loan) => (
                                <tr key={loan.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{loan.user_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{loan.prasarana_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div className="text-xs">
                                            <div>Mulai: {new Date(loan.start_date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</div>
                                            <div>Selesai: {new Date(loan.end_date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{loan.reason}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => handleAction(loan.id, 'approved')} className="text-green-600 hover:text-green-900 mr-4">
                                            <FaCheck className="inline mr-1" /> Setuju
                                        </button>
                                        <button onClick={() => handleAction(loan.id, 'rejected')} className="text-red-600 hover:text-red-900">
                                            <FaTimes className="inline mr-1" /> Tolak
                                        </button>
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

export default PeminjamanApproval;
