import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';

export const AnimalesList = () => {
    const [animales, setAnimales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAnimales = async () => {
            try {
                const response = await fetch('http://localhost:5000/');
                if (!response.ok) {
                    throw new Error('Error al obtener los datos');
                }
                const data = await response.json();
                setAnimales(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAnimales();
    }, []);

    if (loading) {
        return (
            <Container className="text-center my-5">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
                <p>Cargando animales...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="my-5">
                <Alert variant="danger">
                    Error al cargar los datos: {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Lista de Animales</h2>
            <Row className="g-4">
                {animales.map((animal) => (
                    <Col key={animal._id} xs={12} sm={6} md={4} lg={3}>
                        <Card className="h-100 shadow-sm">
                            <Card.Body>
                                <Card.Title className="text-capitalize">
                                    {animal.tipo}
                                </Card.Title>
                                <Card.Text>
                                    <strong>Estado:</strong> {animal.estado}
                                </Card.Text>
                                {animal.edad && (
                                    <Card.Text>
                                        <strong>Edad:</strong> {animal.edad} años
                                    </Card.Text>
                                )}
                                <Card.Text className="text-muted small">
                                    ID: {animal._id.substring(0, 8)}...
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default AnimalesList;