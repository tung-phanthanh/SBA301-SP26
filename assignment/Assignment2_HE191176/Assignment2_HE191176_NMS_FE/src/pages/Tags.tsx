import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Container, Alert } from 'react-bootstrap';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

interface Tag {
    tagId?: number;
    tagName: string;
    note: string;
}

const Tags: React.FC = () => {
    const { user } = useAuth();
    const [tags, setTags] = useState<Tag[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [currentTag, setCurrentTag] = useState<Tag>({ tagName: '', note: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const canEdit = user?.accountRole === 1 || user?.accountRole === 2;

    const fetchTags = async () => {
        try {
            const res = await axiosClient.get('/tags');
            setTags(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTags();
    }, []);

    const handleSave = async () => {
        try {
            if (currentTag.tagId) {
                await axiosClient.put(`/tags/${currentTag.tagId}`, currentTag);
                setSuccess('Tag updated successfully');
            } else {
                await axiosClient.post('/tags', currentTag);
                setSuccess('Tag created successfully');
            }
            setShowModal(false);
            fetchTags();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to save tag');
            setTimeout(() => setError(''), 3000);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await axiosClient.delete(`/tags/${id}`);
            setSuccess('Tag deleted successfully');
            fetchTags();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to delete tag');
            setTimeout(() => setError(''), 3000);
        }
    };

    const openModal = (tag?: Tag) => {
        setCurrentTag(tag || { tagName: '', note: '' });
        setShowModal(true);
    };

    return (
        <Container>
            <h2 className="mb-4">Tags Management</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            {canEdit && (
                <Button className="mb-3" onClick={() => openModal()}>Add New Tag</Button>
            )}

            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tag Name</th>
                        <th>Note</th>
                        {canEdit && <th>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {tags.map(tag => (
                        <tr key={tag.tagId}>
                            <td>{tag.tagId}</td>
                            <td>{tag.tagName}</td>
                            <td>{tag.note}</td>
                            {canEdit && (
                                <td>
                                    <Button variant="warning" size="sm" className="me-2" onClick={() => openModal(tag)}>Edit</Button>
                                    <Button variant="danger" size="sm" onClick={() => handleDelete(tag.tagId!)}>Delete</Button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{currentTag.tagId ? 'Edit Tag' : 'Add Tag'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tag Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={currentTag.tagName}
                                onChange={e => setCurrentTag({ ...currentTag, tagName: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Note</Form.Label>
                            <Form.Control
                                as="textarea"
                                value={currentTag.note}
                                onChange={e => setCurrentTag({ ...currentTag, note: e.target.value })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={handleSave}>Save</Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default Tags;
