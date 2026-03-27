import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaList, FaNewspaper, FaUsers, FaCog } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Sidebar: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '280px', minHeight: '100vh' }}>
            <hr />
            <Nav className="flex-column mb-auto">
                <Nav.Item>
                    <NavLink to="/dashboard" className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}>
                        <FaTachometerAlt className="me-2" />
                        Dashboard
                    </NavLink>
                </Nav.Item>
                <Nav.Item>
                    <NavLink to="/categories" className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}>
                        <FaList className="me-2" />
                        Categories
                    </NavLink>
                </Nav.Item>
                <Nav.Item>
                    <NavLink to="/news" className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}>
                        <FaNewspaper className="me-2" />
                        News
                    </NavLink>
                </Nav.Item>
                <Nav.Item>
                    <NavLink to="/tags" className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}>
                        <FaList className="me-2" />
                        Tags
                    </NavLink>
                </Nav.Item>
                {user?.role === 'ADMIN' && (

                    <Nav.Item>
                        <NavLink to="/users" className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}>
                            <FaUsers className="me-2" />
                            Users
                        </NavLink>
                    </Nav.Item>
                )}
                <Nav.Item>
                    <NavLink to="/settings" className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}>
                        <FaCog className="me-2" />
                        Settings
                    </NavLink>
                </Nav.Item>
            </Nav>
        </div>
    );
};

export default Sidebar;
