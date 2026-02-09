import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const SiswaWalikelasList = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await api.get('/walikelas');
                setItems(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Nama - nama walikelas</h2>

            <div className="space-y-4">
                {items.length === 0 ? <p className="text-gray-500">Belum ada</p> : items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-400">
                        <h3 className="text-xl font-bold text-gray-800">{item.nama_walikelas}</h3>
                        <p className="text-sm text-gray-500 mb-2">{new Date(item.created_at).toLocaleDateString()}</p>
                        <p className="text-gray-700 whitespace-pre-line">{item.kelas}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SiswaWalikelasList;
