import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaTrash, FaPlus } from 'react-icons/fa';

const PengumumanList = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newItem, setNewItem] = useState({ title: '', content: '' });

    const fetchItems = async () => {
        try {
            const response = await api.get('/pengumuman');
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
        if (window.confirm('Hapus pengumuman ini?')) {
            try {
                await api.delete(`/pengumuman/${id}`);
                fetchItems();
            } catch (error) {
                alert('Gagal menghapus pengumuman');
            }
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/pengumuman', newItem);
            setShowForm(false);
            setNewItem({ title: '', content: '' });
            fetchItems();
        } catch (error) {
            alert('Gagal membuat pengumuman');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Manajemen Pengumuman</h2>
                <button onClick={() => setShowForm(!showForm)} className="bg-school-navy text-white px-4 py-2 rounded flex items-center hover:bg-school-blue">
                    <FaPlus className="mr-2" /> Tambah Pengumuman
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <form onSubmit={handleCreate} className="space-y-4">
                        <input
                            type="text"
                            placeholder="Judul Pengumuman"
                            className="input-field"
                            value={newItem.title}
                            onChange={e => setNewItem({ ...newItem, title: e.target.value })}
                            required
                        />
                        <textarea
                            placeholder="Isi Pengumuman"
                            className="input-field"
                            rows="4"
                            value={newItem.content}
                            onChange={e => setNewItem({ ...newItem, content: e.target.value })}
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
                {items.length === 0 ? <p className="text-gray-500">Belum ada pengumuman.</p> : items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-400 relative">
                        <button onClick={() => handleDelete(item.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-700">
                            <FaTrash />
                        </button>
                        <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">{new Date(item.created_at).toLocaleDateString()}</p>
                        <p className="text-gray-700 whitespace-pre-line">{item.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PengumumanList;
