import React, { useState, useEffect } from 'react';
import { Table, Button, Container, Modal, Form, Badge } from 'react-bootstrap';
import type { Category } from '../types';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const Categories: React.FC = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [formData, setFormData] = useState({
        categoryName: '',
        categoryDescription: '',
        isActive: true,
        parentCategoryId: null as number | null
    });
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await axiosClient.get('/categories');
            setCategories(response.data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch categories");
        } finally {
            setLoading(false);
        }
    };

    const handleShowModal = (category: Category | null = null) => {
        setValidationErrors({});
        if (category) {
            setEditingCategory(category);
            setFormData({
                categoryName: category.categoryName,
                categoryDescription: category.categoryDescription,
                isActive: category.isActive,
                parentCategoryId: category.parentCategoryId || null
            });
        } else {
            setEditingCategory(null);
            setFormData({
                categoryName: '',
                categoryDescription: '',
                isActive: true,
                parentCategoryId: null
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
        if (!formData.categoryName.trim()) {
            errors.categoryName = "Category Name is required";
        } else if (formData.categoryName.length < 2 || formData.categoryName.length > 100) {
            errors.categoryName = "Name must be between 2 and 100 characters";
        }

        if (formData.categoryDescription && formData.categoryDescription.length > 250) {
            errors.categoryDescription = "Description must not exceed 250 characters";
        }
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setValidationErrors({});

        if (!validateForm()) return;

        try {
            if (editingCategory) {
                await axiosClient.put(`/categories/${editingCategory.categoryId}`, formData);
                toast.success('Category updated successfully');
            } else {
                await axiosClient.post('/categories', formData);
                toast.success('Category created successfully');
            }
            fetchCategories();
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
                toast.error('Operation failed. Please try again.');
            }
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                await axiosClient.delete(`/categories/${id}`);
                toast.success('Category deleted successfully');
                fetchCategories();
            } catch (error: any) {
                console.error(error);
                const message = error.response?.data?.message || 'Failed to delete category';
                toast.error(message);
            }
        }
    };

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Categories</h2>
                <Button variant="primary" onClick={() => handleShowModal()}>
                    <FaPlus className="me-2" /> Add Category
                </Button>
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <Table striped bordered hover responsive>
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((category) => (
                            <tr key={category.categoryId}>
                                <td>{category.categoryId}</td>
                                <td>{category.categoryName}</td>
                                <td>{category.categoryDescription}</td>
                                <td>
                                    <Badge bg={category.isActive ? 'success' : 'secondary'}>
                                        {category.isActive ? 'Active' : 'Inactive'}
                                    </Badge>
                                </td>
                                <td>
                                    <Button variant="outline-primary" size="sm" className="me-2" onClick={() => handleShowModal(category)}>
                                        <FaEdit />
                                    </Button>
                                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(category.categoryId)}>
                                        <FaTrash />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center">No categories found</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            )}

            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingCategory ? 'Edit Category' : 'Add Category'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Category Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.categoryName}
                                onChange={(e) => setFormData({ ...formData, categoryName: e.target.value })}
                                isInvalid={!!validationErrors.categoryName}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.categoryName}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={formData.categoryDescription}
                                onChange={(e) => setFormData({ ...formData, categoryDescription: e.target.value })}
                                isInvalid={!!validationErrors.categoryDescription}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.categoryDescription}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Check
                                type="checkbox"
                                label="Active"
                                checked={formData.isActive}
                                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                            />
                        </Form.Group>
                        <div className="d-flex justify-content-end">
                            <Button variant="secondary" onClick={handleCloseModal} className="me-2">
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                {editingCategory ? 'Update' : 'Create'}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Categories;
