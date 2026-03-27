import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="border-bottom border-secondary">
            <Container fluid>
                <Navbar.Brand href="#" className="d-flex align-items-center">
                    <img
                        src="/src/assets/logo.png"
                        width="30"
                        height="30"
                        className="d-inline-block align-top me-2"
                        alt="FUNews Logo"
                    />
                    FUNews Management
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    <Nav>
                        {user && (
                            <div className="d-flex align-items-center gap-3">
                                <span className="text-light">Welcome, {user.accountName} ({user.accountRole === 1 ? 'Admin' : 'Staff'})</span>

                                <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
                            </div>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
