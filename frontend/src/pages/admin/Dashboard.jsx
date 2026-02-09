import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaUsers, FaBox, FaClipboardList, FaCheckCircle, FaTimesCircle, FaClock } from 'react-icons/fa';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Admin</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full mr-4 text-blue-600">
                        <FaUsers size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total User</p>
                        <h3 className="text-2xl font-bold">{stats?.users || 0}</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex items-center">
                    <div className="p-3 bg-green-100 rounded-full mr-4 text-green-600">
                        <FaBox size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Prasarana</p>
                        <h3 className="text-2xl font-bold">{stats?.prasarana || 0}</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 flex items-center">
                    <div className="p-3 bg-purple-100 rounded-full mr-4 text-purple-600">
                        <FaClipboardList size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Peminjaman</p>
                        <h3 className="text-2xl font-bold">{stats?.peminjaman || 0}</h3>
                    </div>
                </div>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-gray-700">Status Peminjaman</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded shadow flex items-center justify-between">
                    <div className="flex items-center">
                        <FaClock className="text-yellow-500 mr-2" />
                        <span>Menunggu</span>
                    </div>
                    <span className="font-bold">{stats?.peminjaman_by_status?.pending || 0}</span>
                </div>
                <div className="bg-white p-4 rounded shadow flex items-center justify-between">
                    <div className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-2" />
                        <span>Disetujui</span>
                    </div>
                    <span className="font-bold">{stats?.peminjaman_by_status?.approved || 0}</span>
                </div>
                <div className="bg-white p-4 rounded shadow flex items-center justify-between">
                    <div className="flex items-center">
                        <FaTimesCircle className="text-red-500 mr-2" />
                        <span>Ditolak</span>
                    </div>
                    <span className="font-bold">{stats?.peminjaman_by_status?.rejected || 0}</span>
                </div>
                <div className="bg-white p-4 rounded shadow flex items-center justify-between">
                    <div className="flex items-center">
                        <FaCheckCircle className="text-blue-500 mr-2" />
                        <span>Dikembalikan</span>
                    </div>
                    <span className="font-bold">{stats?.peminjaman_by_status?.returned || 0}</span>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
