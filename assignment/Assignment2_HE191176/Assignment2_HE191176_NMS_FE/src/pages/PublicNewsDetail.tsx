import React, { useEffect, useState } from 'react';
import { Container, Card, Badge, Button, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { FaArrowLeft } from 'react-icons/fa';

interface Tag {
    tagId: number;
    tagName: string;
}

interface NewsDetail {
    newsArticleId: number;
    newsTitle: string;
    headline: string;
    newsContent: string;
    newsSource: string;
    createdDate: string;
    category: { categoryName: string };
    tags: Tag[];
}

const PublicNewsDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [news, setNews] = useState<NewsDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchNewsDetail(id);
        }
    }, [id]);

    const fetchNewsDetail = async (newsId: string) => {
        try {
            const res = await axiosClient.get(`/news/${newsId}`);
            setNews(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Container className="py-5 text-center"><Spinner animation="border" /></Container>;
    if (!news) return <Container className="py-5 text-center"><p>News article not found.</p></Container>;

    return (
        <Container className="py-5">
            <Button variant="outline-secondary" className="mb-4" onClick={() => navigate(-1)}>
                <FaArrowLeft className="me-2" /> Back
            </Button>

            <Card>
                <Card.Body>
                    <div className="d-flex justify-content-between mb-3">
                        <Badge bg="info" className="fs-6">{news.category?.categoryName}</Badge>
                        <span className="text-muted">{new Date(news.createdDate).toLocaleDateString()}</span>
                    </div>
                    <Card.Title as="h1" className="mb-3">{news.newsTitle}</Card.Title>
                    <Card.Subtitle className="mb-4 text-muted fs-5">{news.headline}</Card.Subtitle>

                    <Card.Text style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
                        {news.newsContent}
                    </Card.Text>

                    <div className="mt-4 pt-3 border-top">
                        <h5>Tags:</h5>
                        <div>
                            {news.tags && news.tags.map(tag => (
                                <Badge bg="secondary" className="me-2 fs-6" key={tag.tagId}>
                                    {tag.tagName}
                                </Badge>
                            ))}
                            {(!news.tags || news.tags.length === 0) && <span className="text-muted">No tags</span>}
                        </div>
                    </div>
                </Card.Body>
                <Card.Footer className="text-muted">
                    Source: {news.newsSource}
                </Card.Footer>
            </Card>
        </Container>
    );
};

export default PublicNewsDetail;
