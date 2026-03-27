import React, { useState, useEffect } from 'react';
import { Table, Button, Container, Modal, Form, Badge } from 'react-bootstrap';
import type { News, Category } from '../types';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaPlus, FaEye } from 'react-icons/fa';

const NewsPage: React.FC = () => {
    const [newsList, setNewsList] = useState<News[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [editingNews, setEditingNews] = useState<News | null>(null);
    const [viewingNews, setViewingNews] = useState<News | null>(null);
    const [tags, setTags] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        newsTitle: '',
        headline: '',
        newsContent: '',
        newsSource: '',
        categoryId: 0,
        newsStatus: true,
        tagIds: [] as number[]
    });
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        fetchNews();
        fetchCategories();
        fetchTags();
    }, []);

    const fetchTags = async () => {
        try {
            const response = await axiosClient.get('/tags');
            setTags(response.data);
        } catch (error) {
            console.error("Failed to load tags", error);
        }
    };

    // ... existing fetchNews and fetchCategories ...

    const handleShowModal = (news: News | null = null) => {
        setValidationErrors({});
        if (news) {
            setEditingNews(news);
            setFormData({
                newsTitle: news.newsTitle,
                headline: news.headline,
                newsContent: news.newsContent,
                newsSource: news.newsSource,
                categoryId: news.category ? news.category.categoryId : 0,
                newsStatus: news.newsStatus,
                tagIds: news.tags ? news.tags.map((t: any) => t.tagId) : []
            });
        } else {
            setEditingNews(null);
            setFormData({
                newsTitle: '',
                headline: '',
                newsContent: '',
                newsSource: '',
                categoryId: categories.length > 0 ? categories[0].categoryId : 0,
                newsStatus: true,
                tagIds: []
            });
        }
        setShowModal(true);
    };

    const fetchNews = async () => {
        try {
            const response = await axiosClient.get('/news');
            setNewsList(response.data);
        } catch (error) {
            console.error(error);
            toast.error('Failed to load news');
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axiosClient.get('/categories');
            setCategories(response.data.filter((c: Category) => c.isActive));
        } catch (error) {
            console.error("Failed to load categories for select", error);
        }
    };



    const handleCloseModal = () => {
        setShowModal(false);
        setValidationErrors({});
    };

    const handleShowDetail = (news: News) => {
        setViewingNews(news);
        setShowDetailModal(true);
    };

    const validateForm = () => {
        const errors: Record<string, string> = {};
        if (!formData.newsTitle.trim()) {
            errors.newsTitle = "Title is required";
        }
        if (!formData.headline.trim()) {
            errors.headline = "Headline is required";
        }
        if (!formData.newsContent.trim()) {
            errors.newsContent = "Content is required";
        }
        if (formData.categoryId === 0) {
            errors.categoryId = "Category must be selected";
        }
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        setValidationErrors({});

        if (!validateForm()) return;

        try {
            const payload = {
                newsTitle: formData.newsTitle,
                headline: formData.headline,
                newsContent: formData.newsContent,
                newsSource: formData.newsSource,
                newsStatus: formData.newsStatus,
                category: { categoryId: formData.categoryId },
                tags: formData.tagIds.map(id => ({ tagId: id }))
            };

            if (editingNews) {
                await axiosClient.put(`/news/${editingNews.newsArticleId}`, payload);
                toast.success('News updated successfully');
            } else {
                await axiosClient.post('/news', { ...payload, createdDate: new Date().toISOString() });
                toast.success('News created successfully');
            }
            fetchNews();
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
        if (window.confirm('Are you sure you want to delete this article?')) {
            try {
                await axiosClient.delete(`/news/${id}`);
                toast.success('News deleted successfully');
                fetchNews();
            } catch (error: any) {
                console.error(error);
                const message = error.response?.data?.message || 'Failed to delete news';
                toast.error(message);
            }
        }
    };

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>News Management</h2>
                <Button variant="primary" onClick={() => handleShowModal()}>
                    <FaPlus className="me-2" /> Add News
                </Button>
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <Table striped bordered hover responsive>
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newsList.map((news) => (
                            <tr key={news.newsArticleId}>
                                <td>{news.newsArticleId}</td>
                                <td>
                                    <div className="fw-bold">{news.newsTitle}</div>
                                    <small className="text-muted">{news.headline}</small>
                                </td>
                                <td>{news.category?.categoryName || 'Unknown'}</td>
                                <td>{news.createdDate ? new Date(news.createdDate).toLocaleDateString() : ''}</td>
                                <td>
                                    <Badge bg={news.newsStatus ? 'success' : 'secondary'}>
                                        {news.newsStatus ? 'Active' : 'Inactive'}
                                    </Badge>
                                </td>
                                <td>
                                    <Button variant="outline-info" size="sm" className="me-2" onClick={() => handleShowDetail(news)}>
                                        <FaEye />
                                    </Button>
                                    <Button variant="outline-primary" size="sm" className="me-2" onClick={() => handleShowModal(news)}>
                                        <FaEdit />
                                    </Button>
                                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(news.newsArticleId)}>
                                        <FaTrash />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                        {newsList.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center">No news found</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            )}

            {/* Create/Edit Modal */}
            <Modal show={showModal} onHide={handleCloseModal} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{editingNews ? 'Edit News' : 'Add News'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.newsTitle}
                                onChange={(e) => setFormData({ ...formData, newsTitle: e.target.value })}
                                isInvalid={!!validationErrors.newsTitle}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.newsTitle}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Headline</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.headline}
                                onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                                isInvalid={!!validationErrors.headline}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.headline}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Category</Form.Label>
                            <Form.Select
                                value={formData.categoryId}
                                onChange={(e) => setFormData({ ...formData, categoryId: Number(e.target.value) })}
                                isInvalid={!!validationErrors.categoryId}
                            >
                                <option value={0}>Select Category</option>
                                {categories.map(c => (
                                    <option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>
                                ))}
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.categoryId}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Tags</Form.Label>
                            <div className="d-flex flex-wrap gap-2">
                                {tags.map(tag => (
                                    <Form.Check
                                        type="checkbox"
                                        key={tag.tagId}
                                        id={`tag-${tag.tagId}`}
                                        label={tag.tagName}
                                        checked={formData.tagIds.includes(tag.tagId)}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            setFormData(prev => {
                                                if (checked) {
                                                    return { ...prev, tagIds: [...prev.tagIds, tag.tagId] };
                                                } else {
                                                    return { ...prev, tagIds: prev.tagIds.filter(id => id !== tag.tagId) };
                                                }
                                            });
                                        }}
                                    />
                                ))}
                            </div>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Source</Form.Label>
                            <Form.Control
                                type="text"
                                value={formData.newsSource}
                                onChange={(e) => setFormData({ ...formData, newsSource: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Content</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={5}
                                value={formData.newsContent}
                                onChange={(e) => setFormData({ ...formData, newsContent: e.target.value })}
                                isInvalid={!!validationErrors.newsContent}
                            />
                            <Form.Control.Feedback type="invalid">
                                {validationErrors.newsContent}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Check
                                type="checkbox"
                                label="Active"
                                checked={formData.newsStatus}
                                onChange={(e) => setFormData({ ...formData, newsStatus: e.target.checked })}
                            />
                        </Form.Group>
                        <div className="d-flex justify-content-end">
                            <Button variant="secondary" onClick={handleCloseModal} className="me-2">
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                {editingNews ? 'Update' : 'Create'}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>

            {/* View Detail Modal */}
            <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{viewingNews?.newsTitle}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {viewingNews && (
                        <>
                            <h5>{viewingNews.headline}</h5>
                            <p className="text-muted">
                                Category: {viewingNews.category?.categoryName || 'Unknown'} |
                                Source: {viewingNews.newsSource} |
                                Date: {viewingNews.createdDate ? new Date(viewingNews.createdDate).toLocaleDateString() : ''}
                            </p>
                            <hr />
                            <p style={{ whiteSpace: 'pre-wrap' }}>{viewingNews.newsContent}</p>
                        </>
                    )}
                    {viewingNews?.tags && viewingNews.tags.length > 0 && (
                        <div className="mt-3">
                            <strong>Tags: </strong>
                            {viewingNews.tags.map((t: any) => (
                                <Badge bg="secondary" className="me-1" key={t.tagId}>{t.tagName}</Badge>
                            ))}
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDetailModal(false)}>Close</Button>
                </Modal.Footer>
            </Modal>
        </Container >
    );
};

export default NewsPage;
