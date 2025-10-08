import React from 'react';
import Card from 'react-bootstrap/Card';
import nacional from './nacional.jpg';
import bucaros from './bucaros.jpeg';
import junior from './junior.jpg';
import america from './america.jpg';
import './CardFutbol.css'; // Archivo CSS personalizado

export const CardFutbol = () => {
    return (
        <div className="cards-container">
            <div className="card-wrapper">
                <Card>
                    <Card.Img variant="top" src={nacional} />
                    <Card.Body>
                        <Card.Title>Atlético Nacional</Card.Title>
                        <Card.Text>
                            Torneo de la copa Colombiana.
                        </Card.Text>
                    </Card.Body>
                </Card>
            </div>
            <div className="card-wrapper">
                <Card>
                    <Card.Img variant="top" src={bucaros} />
                    <Card.Body>
                        <Card.Title>Atlético Bucaramanga</Card.Title>
                        <Card.Text>
                            Torneo de la copa Colombiana.
                        </Card.Text>
                    </Card.Body>
                </Card>
            </div>
            <div className="card-wrapper">
                <Card>
                    <Card.Img variant="top" src={junior} />
                    <Card.Body>
                        <Card.Title>Atlético Junior</Card.Title>
                        <Card.Text>
                            Torneo de la copa Colombiana.
                        </Card.Text>
                    </Card.Body>
                </Card>
            </div>
            <div className="card-wrapper">
                <Card>
                    <Card.Img variant="top" src={america} />
                    <Card.Body>
                        <Card.Title>América de Cali</Card.Title>
                        <Card.Text>
                            Torneo de la copa Colombiana.
                        </Card.Text>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default CardFutbol;