import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaTrash, FaPlus } from 'react-icons/fa';

const WalikelasList = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newItem, setNewItem] = useState({ nama_walikelas: '', kelas: '' });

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

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Hapus nama walikelas ini?')) {
            try {
                await api.delete(`/walikelas/${id}`);
                fetchItems();
            } catch (error) {
                alert('Gagal menghapus nama walikelas');
            }
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/walikelas', newItem);
            setShowForm(false);
            setNewItem({ nama_walikelas: '', kelas: '' });
            fetchItems();
        } catch (error) {
            alert('Gagal membuat nama walikelas');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Nama - Nama Walikelas</h2>
                <button onClick={() => setShowForm(!showForm)} className="bg-school-navy text-white px-4 py-2 rounded flex items-center hover:bg-school-blue">
                    <FaPlus className="mr-2" /> Tambah Nama Walikelas
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <form onSubmit={handleCreate} className="space-y-4">
                        <input
                            type="text"
                            placeholder="Nama Walikelas"
                            className="input-field"
                            value={newItem.nama_walikelas}
                            onChange={e => setNewItem({ ...newItem, nama_walikelas: e.target.value })}
                            required
                        />
                        <textarea
                            placeholder="kelas"
                            className="input-field"
                            rows="4"
                            value={newItem.kelas}
                            onChange={e => setNewItem({ ...newItem, kelas: e.target.value })}
                            required
                        />
                        <div className="flex justify-end space-x-2">
                            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600">Batal</button>
                            <button type="submit" className="bg-school-navy text-white px-4 py-2 rounded">Simpan</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="space-y-4">
                {items.length === 0 ? <p className="text-gray-500">Belum ada</p> : items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-400 relative">
                        <button onClick={() => handleDelete(item.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-700">
                            <FaTrash />
                        </button>
                        <h3 className="text-xl font-bold text-gray-800">{item.nama_walikelas}</h3>
                        <p className="text-sm text-gray-500 mb-2">{new Date(item.created_at).toLocaleDateString()}</p>
                        <p className="text-gray-700 whitespace-pre-line">{item.kelas}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WalikelasList;
