import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { FaHome, FaBox, FaClipboardList, FaUsers, FaBullhorn, FaSignOutAlt, FaHistory, FaBars, FaTimes, FaLayerGroup } from 'react-icons/fa';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(true);

    const isActive = (path) => {
        return location.pathname === path ? 'bg-school-blue' : '';
    };

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`bg-school-navy text-white min-h-screen flex flex-col transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                {isOpen && (
                    <div>
                        <h1 className="text-xl font-bold truncate">Sarpras App</h1>
                        <p className="text-xs text-gray-400 mt-1 truncate max-w-[150px]">{user?.fullname}</p>
                    </div>
                )}
                <button onClick={toggleSidebar} className="text-gray-300 hover:text-white focus:outline-none p-2">
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            <nav className="flex-1 p-2 space-y-2 mt-4">
                {user?.role === 'admin' && (
                    <>
                        <Link to="/admin/dashboard" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/dashboard')} ${!isOpen && 'justify-center'}`} title="Dashboard">
                            <FaHome size={20} /> {isOpen && <span>Dashboard</span>}
                        </Link>
                        <Link to="/admin/prasarana" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/prasarana')} ${!isOpen && 'justify-center'}`} title="Data Prasarana">
                            <FaBox size={20} /> {isOpen && <span>Data Prasarana</span>}
                        </Link>
                        <Link to="/admin/peminjaman" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/peminjaman')} ${!isOpen && 'justify-center'}`} title="Peminjaman">
                            <FaClipboardList size={20} /> {isOpen && <span>Peminjaman</span>}
                        </Link>
                        <Link to="/admin/history" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/history')} ${!isOpen && 'justify-center'}`} title="History">
                            <FaHistory size={20} /> {isOpen && <span>History</span>}
                        </Link>
                        <Link to="/admin/users" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/users')} ${!isOpen && 'justify-center'}`} title="Manajemen User">
                            <FaUsers size={20} /> {isOpen && <span>Manajemen User</span>}
                        </Link>
                        <Link to="/admin/pengumuman" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/pengumuman')} ${!isOpen && 'justify-center'}`} title="Pengumuman">
                            <FaBullhorn size={20} /> {isOpen && <span>Pengumuman</span>}
                        </Link>
                        <Link to="/admin/walikelas" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/admin/walikelas')} ${!isOpen && 'justify-center'}`} title="Nama Walikelas">
                            <FaLayerGroup size={20} /> {isOpen && <span>Data Nama Walikelas</span>}
                        </Link>
                    </>
                )}

                {user?.role === 'siswa' && (
                    <>
                        <Link to="/siswa/dashboard" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/siswa/dashboard')} ${!isOpen && 'justify-center'}`} title="Dashboard">
                            <FaHome size={20} /> {isOpen && <span>Dashboard</span>}
                        </Link>
                        <Link to="/siswa/prasarana" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/siswa/prasarana')} ${!isOpen && 'justify-center'}`} title="Daftar Prasarana">
                            <FaBox size={20} /> {isOpen && <span>Daftar Prasarana</span>}
                        </Link>
                        <Link to="/siswa/peminjaman" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/siswa/peminjaman')} ${!isOpen && 'justify-center'}`} title="Peminjaman Saya">
                            <FaClipboardList size={20} /> {isOpen && <span>Peminjaman Saya</span>}
                        </Link>
                        <Link to="/siswa/pengumuman" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/siswa/pengumuman')} ${!isOpen && 'justify-center'}`} title="Pengumuman">
                            <FaBullhorn size={20} /> {isOpen && <span>Pengumuman</span>}
                        </Link>
                        <Link to="/siswa/walikelas" className={`flex items-center space-x-3 p-3 rounded hover:bg-school-blue ${isActive('/siswa/walikelas')} ${!isOpen && 'justify-center'}`} title="Nama Walikelas">
                            <FaLayerGroup size={20} /> {isOpen && <span>Data Nama Walikelas</span>}
                        </Link>
                    </>
                )}
            </nav>

            <div className="p-4 border-t border-gray-700">
                <button onClick={logout} className={`flex items-center space-x-3 p-3 w-full rounded hover:bg-red-700 text-red-100 ${!isOpen && 'justify-center'}`} title="Logout">
                    <FaSignOutAlt size={20} /> {isOpen && <span>Logout</span>}
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
