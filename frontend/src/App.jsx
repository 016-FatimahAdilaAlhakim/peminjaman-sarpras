import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout/Layout';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import PrasaranaList from './pages/admin/PrasaranaList';
import PrasaranaForm from './pages/admin/PrasaranaForm';
import PeminjamanApproval from './pages/admin/PeminjamanApproval';
import PeminjamanHistory from './pages/admin/PeminjamanHistory';
import UsersList from './pages/admin/UsersList';
import PengumumanList from './pages/admin/PengumumanList';
import WalikelasList from './pages/admin/WalikelasList';

// Siswa Pages
import SiswaDashboard from './pages/siswa/Dashboard';
import SiswaPrasarana from './pages/siswa/PrasaranaList';
import PeminjamanForm from './pages/siswa/PeminjamanForm';
import SiswaPeminjamanHistory from './pages/siswa/PeminjamanHistory';
import SiswaPengumuman from './pages/siswa/PengumumanList';
import SiswaWalikelasList from './pages/siswa/WalikelasList';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = React.useContext(AuthContext);

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/login" element={<Login />} />

                {/* Admin Routes */}
                <Route element={<ProtectedRoute allowedRoles={['admin']}><Layout /></ProtectedRoute>}>
                    <Route path="/admin/dashboard" element={<Dashboard />} />

                    <Route path="/admin/prasarana" element={<PrasaranaList />} />
                    <Route path="/admin/prasarana/add" element={<PrasaranaForm />} />
                    <Route path="/admin/prasarana/edit/:id" element={<PrasaranaForm />} />

                    <Route path="/admin/peminjaman" element={<PeminjamanApproval />} />
                    <Route path="/admin/history" element={<PeminjamanHistory />} />
                    <Route path="/admin/users" element={<UsersList />} />
                    <Route path="/admin/pengumuman" element={<PengumumanList />} />
                    <Route path="/admin/walikelas" element={<WalikelasList />} />

                </Route>

                {/* Siswa Routes */}
                <Route element={<ProtectedRoute allowedRoles={['siswa']}><Layout /></ProtectedRoute>}>
                    <Route path="/siswa/dashboard" element={<SiswaDashboard />} />
                    <Route path="/siswa/prasarana" element={<SiswaPrasarana />} />
                    <Route path="/siswa/peminjaman/create/:id" element={<PeminjamanForm />} />
                    <Route path="/siswa/peminjaman" element={<SiswaPeminjamanHistory />} />
                    <Route path="/siswa/pengumuman" element={<SiswaPengumuman />} />
                    <Route path="/siswa/walikelas" element={<WalikelasList />} />
                </Route>

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </AuthProvider>
    );
}

export default App;
