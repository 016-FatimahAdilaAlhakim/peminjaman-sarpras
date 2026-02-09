import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Link } from 'react-router-dom';

const SiswaPrasarana = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await api.get('/prasarana');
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
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Daftar Prasarana</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <div className="h-48 bg-gray-200 w-full object-cover">
                            {item.image_url ? (
                                <img src={`http://localhost:3000${item.image_url}`} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                            )}
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                            <div className="flex justify-between items-center">
                                <span className={`text-sm px-2 py-1 rounded ${item.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    Tersedia: {item.stock}
                                </span>
                                <Link
                                    to={`/siswa/peminjaman/create/${item.id}`}
                                    className={`px-4 py-2 rounded text-sm font-medium ${item.stock > 0 ? 'bg-school-navy text-white hover:bg-school-blue' : 'bg-gray-300 text-gray-500 cursor-not-allowed pointer-events-none'}`}
                                >
                                    Pinjam
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SiswaPrasarana;
