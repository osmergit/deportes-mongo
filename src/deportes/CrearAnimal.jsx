import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export const CrearAnimal = () => {
    const [formData, setFormData] = useState({
        tipo: '',
        estado: '',
        edad: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const response = await fetch('http://localhost:5000/crear', {
                method: 'POST', // Cambié a POST que es más apropiado para crear
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Error al crear el animal');
            }

            const result = await response.text();
            setMessage('Animal creado exitosamente!');
            setFormData({ tipo: '', estado: '', edad: '' }); // Limpiar formulario
            
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col xs={12} md={8} lg={6}>
                    <Card className="shadow">
                        <Card.Body>
                            <Card.Title className="text-center mb-4">
                                Crear Nuevo Animal
                            </Card.Title>

                            {message && (
                                <Alert variant="success" className="mb-3">
                                    {message}
                                </Alert>
                            )}

                            {error && (
                                <Alert variant="danger" className="mb-3">
                                    Error: {error}
                                </Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Tipo de Animal</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="tipo"
                                        value={formData.tipo}
                                        onChange={handleChange}
                                        placeholder="Ej: Perro, Gato, Vaca"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Estado</Form.Label>
                                    <Form.Select
                                        name="estado"
                                        value={formData.estado}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Selecciona un estado</option>
                                        <option value="feliz">Feliz</option>
                                        <option value="triste">Triste</option>
                                        <option value="enfermo">Enfermo</option>
                                        <option value="juguetón">Juguetón</option>
                                        <option value="hambriento">Hambriento</option>
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Edad</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="edad"
                                        value={formData.edad}
                                        onChange={handleChange}
                                        placeholder="Edad en años"
                                        min="0"
                                        max="50"
                                    />
                                    <Form.Text className="text-muted">
                                        La edad es opcional
                                    </Form.Text>
                                </Form.Group>

                                <div className="d-grid">
                                    <Button 
                                        variant="primary" 
                                        type="submit" 
                                        disabled={loading}
                                        size="lg"
                                    >
                                        {loading ? 'Creando...' : 'Crear Animal'}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CrearAnimal;