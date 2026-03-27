import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, Form, InputGroup } from 'react-bootstrap';
import axiosClient from '../api/axiosClient';
import { Link } from 'react-router-dom';

interface News {
    newsArticleId: number;
    newsTitle: string;
    headline: string;
    newsContent: string;
    newsSource: string;
    createdDate: string;
    categoryName: string;
    tags: Array<{ tagName: string }>;
}

const PublicNews: React.FC = () => {
    const [newsList, setNewsList] = useState<News[]>([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            const res = await axiosClient.get('/news/active');
            setNewsList(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axiosClient.get(`/news/search?q=${search}`);
            setNewsList(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container className="py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Latest News</h1>
                <Link to="/login" className="btn btn-primary">Login</Link>
            </div>

            <Form onSubmit={handleSearch} className="mb-4">
                <InputGroup>
                    <Form.Control
                        placeholder="Search news..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    <InputGroup.Text style={{ cursor: 'pointer' }} onClick={() => handleSearch({ preventDefault: () => { } } as any)}>
                        Search
                    </InputGroup.Text>
                </InputGroup>
            </Form>

            <Row>
                {newsList.map(news => (
                    <Col md={6} lg={4} className="mb-4" key={news.newsArticleId}>
                        <Card className="h-100">
                            <Card.Body>
                                <div className="d-flex justify-content-between mb-2">
                                    <Badge bg="info">{news.categoryName}</Badge>
                                    <small className="text-muted">{new Date(news.createdDate).toLocaleDateString()}</small>
                                </div>
                                <Card.Title>
                                    <Link to={`/news/${news.newsArticleId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        {news.newsTitle}
                                    </Link>
                                </Card.Title>
                                <Card.Subtitle className="mb-2 text-muted">{news.headline}</Card.Subtitle>
                                <Card.Text className="text-truncate">
                                    {news.newsContent}
                                </Card.Text>
                                <Link to={`/news/${news.newsArticleId}`} className="btn btn-sm btn-outline-primary mt-2">Read More</Link>
                                <div className="mt-2">
                                    {news.tags.map((tag, idx) => (
                                        <Badge bg="secondary" className="me-1" key={idx}>{tag.tagName}</Badge>
                                    ))}
                                </div>
                            </Card.Body>
                            <Card.Footer>
                                <small className="text-muted">Source: {news.newsSource}</small>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default PublicNews;
