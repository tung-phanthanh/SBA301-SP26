import React, { useState, useEffect } from 'react';
import { Table, Button, Container, Modal, Form, Badge } from 'react-bootstrap';
import type { Account } from '../types';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Users: React.FC = () => {
    const { user: currentUser } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState<Account | null>(null);
    const [formData, setFormData] = useState({
        accountEmail: '',
        accountName: '',
        accountPassword: '',
        accountRole: 2 // Default to Staff
    });
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (currentUser?.accountRole !== 1) { // 1 is Admin
            // navigate('/dashboard');
        }
        fetchUsers();
    }, [currentUser, navigate]);

    const fetchUsers = async () => {
        try {
            const response = await axiosClient.get('/accounts');
            setUsers(response.data);
        } catch (error) {
            console.error(error);
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleShowModal = (user: Account | null = null) => {
        setValidationErrors({});
        if (user) {
            setEditingUser(user);
            setFormData({
                accountEmail: user.accountEmail,
                accountName: user.accountName,
                accountPassword: '', // Don't show password
                accountRole: user.accountRole
            });
        } else {
            setEditingUser(null);
            setFormData({
                accountEmail: '',
                accountName: '',
                accountPassword: '',
                accountRole: 2
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setValidationErrors({});
    };

    const validateForm = () => {
        const errors: Record<string, string> = {};
        if (!formData.accountName.trim()) {
            errors.accountName = "Full Name is required";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.accountEmail.trim()) {
            errors.accountEmail = "Email is required";
        } else if (!emailRegex.test(formData.accountEmail)) {
            errors.accountEmail = "Invalid email format";
        }

        if (!editingUser) {
            if (!formData.accountPassword) {
                errors.accountPassword = "Password is required for new users";
            } else if (formData.accountPassword.length < 6) {
                errors.accountPassword = "Password must be at least 6 characters";
            }
        } else {
            if (formData.accountPassword && formData.accountPassword.length < 6) {
                errors.accountPassword = "Password must be at least 6 characters";
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setValidationErrors({});

        if (!validateForm()) return;

        try {
            if (editingUser) {
                // Update
                const payload = { ...formData };
                if (!payload.accountPassword) delete (payload as any).accountPassword;
                await axiosClient.put(`/accounts/${editingUser.accountId}`, payload);
                toast.success('User updated successfully');
            } else {
                // Create
                await axiosClient.post('/accounts', formData);
                toast.success('User created successfully');
            }
            fetchUsers();
            handleCloseModal();
        } catch (error: any) {
            console.error(error);
            if (error.response && error.response.data) {
                const data = error.response.data;
                if (data.validationErrors) {
                    setValidationErrors(data.validationErrors);
                } else if (data.message) {
                    toast.error(`Error: ${data.message}`);
                } else {
                    toast.error('Operation failed');
                }
            } else {
                toast.error('Operation failed');
            }
        }
    };

    const handleDelete = async (id: number) => {
        if (id === currentUser?.accountId) {
            toast.error("You cannot delete your own account");
            return;
        }
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await axiosClient.delete(`/accounts/${id}`);
                toast.success('User deleted successfully');
                fetchUsers();
            } catch (error: any) {
                console.error(error);
                const message = error.response?.data?.message || 'Failed to delete user';
                toast.error(message);
            }
        }
    };

    if (currentUser && currentUser.accountRole !== 1) return <p className="text-center mt-4">Access Denied: Admins only</p>;

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>User Management</h2>
                <Button variant="primary" onClick={() => handleShowModal()}>
                    <FaPlus className="me-2" /> Add User
                </Button>
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <Table striped bordered hover responsive>
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.accountId}>
                                <td>{user.accountId}</td>
                                <td>{user.accountName}</td>
                                <td>{user.accountEmail}</td>
                                <td>
                                    <Badge bg={user.accountRole === 1 ? 'danger' : 'info'}>
                                        {user.accountRole === 1 ? 'Admin' : 'Staff'}
                                    </Badge>
                                </td>
                                <td>
                                    <Button variant="outline-primary" size="sm" className="me-2" onClick={() => handleShowModal(user)}>
                                        <FaEdit />
                                    </Button>
                                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(user.accountId)} disabled={user.accountId === currentUser?.accountId}>
                                        <FaTrash />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}

            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingUser ? 'Edit User' : 'Add User'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.accountName}
                                onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                                isInvalid={!!validationErrors.accountName}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.accountName}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                value={formData.accountEmail}
                                onChange={(e) => setFormData({ ...formData, accountEmail: e.target.value })}
                                isInvalid={!!validationErrors.accountEmail}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.accountEmail}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Password {editingUser && '(Leave blank to keep current)'}</Form.Label>
                            <Form.Control
                                type="password"
                                value={formData.accountPassword}
                                onChange={(e) => setFormData({ ...formData, accountPassword: e.target.value })}
                                isInvalid={!!validationErrors.accountPassword}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.accountPassword}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Role</Form.Label>
                            <Form.Select
                                value={formData.accountRole}
                                onChange={(e) => setFormData({ ...formData, accountRole: Number(e.target.value) })}
                            >
                                <option value={1}>Admin</option>
                                <option value={2}>Staff</option>
                            </Form.Select>
                        </Form.Group>
                        <div className="d-flex justify-content-end">
                            <Button variant="secondary" onClick={handleCloseModal} className="me-2">
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                {editingUser ? 'Update' : 'Create'}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Users;
