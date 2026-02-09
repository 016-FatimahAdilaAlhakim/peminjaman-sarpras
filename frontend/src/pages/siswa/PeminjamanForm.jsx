import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useNavigate, useParams } from 'react-router-dom';

const PeminjamanForm = () => {
    const { id } = useParams(); // Prasarana ID
    const navigate = useNavigate();
    const [prasarana, setPrasarana] = useState(null);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPrasarana = async () => {
            try {
                const response = await api.get(`/prasarana/${id}`);
                setPrasarana(response.data);
            } catch (error) {
                console.error(error);
                navigate('/siswa/prasarana');
            }
        };
        if (id) fetchPrasarana();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/peminjaman', {
                prasarana_id: id,
                start_date: startDate,
                end_date: endDate,
                reason: reason
            });
            alert('Pengajuan berhasil dikirim!');
            navigate('/siswa/peminjaman');
        } catch (error) {
            console.error(error);
            alert('Gagal mengajukan peminjaman');
        } finally {
            setLoading(false);
        }
    };

    if (!prasarana) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Form Peminjaman</h2>

            <div className="bg-white p-6 rounded-lg shadow-md max-w-lg">
                <div className="mb-6 p-4 bg-blue-50 rounded-md">
                    <h3 className="font-bold text-blue-900">{prasarana.name}</h3>
                    <p className="text-sm text-blue-700">{prasarana.description}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Waktu Mulai Pinjam</label>
                            <input
                                type="datetime-local"
                                className="input-field"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Waktu Selesai Pinjam</label>
                            <input
                                type="datetime-local"
                                className="input-field"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Alasan Peminjaman</label>
                        <textarea
                            className="input-field"
                            rows="3"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            required
                            placeholder="Contoh: Untuk keperluan praktik olahraga kelas X"
                        />
                    </div>

                    <div className="pt-4 flex space-x-3">
                        <button type="button" onClick={() => navigate('/siswa/prasarana')} className="w-full py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                            Batal
                        </button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Mengirim...' : 'Ajukan Peminjaman'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PeminjamanForm;
