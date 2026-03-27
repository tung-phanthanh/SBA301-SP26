import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const [stats, setStats] = React.useState<any>(null);

    React.useEffect(() => {
        axiosClient.get('/dashboard/stats')
            .then(res => setStats(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <Container>
            <h2 className="mb-4">Dashboard</h2>
            <Row>
                <Col md={4} className="mb-3">
                    <Card className="text-white bg-primary">
                        <Card.Body>
                            <Card.Title>Welcome</Card.Title>
                            <Card.Text>
                                Hello, {user?.accountName}!
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="text-white bg-success">
                        <Card.Body>
                            <Card.Title>News</Card.Title>
                            <Card.Text>
                                {stats ? `${stats.activeNews} Active / ${stats.totalNews} Total` : 'Loading...'}
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card className="text-white bg-warning">
                        <Card.Body>
                            <Card.Title>Categories</Card.Title>
                            <Card.Text>
                                {stats ? (
                                    <>
                                        <div>Categories: {stats.totalCategories}</div>
                                    </>
                                ) : 'Loading...'}
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
