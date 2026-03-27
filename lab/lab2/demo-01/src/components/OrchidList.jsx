import React, { useState } from "react"
import Card from "react-bootstrap/Card"
import Button from "react-bootstrap/Button"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Modal from "react-bootstrap/Modal"
import orchids from "../data/orchids"

const OrchidList = () => {
  const [show, setShow] = useState(false);
  const [selectedOrchid, setSelectedOrchid] = useState(null);

  const handleClose = () => setShow(false);

  const handleShow = (orchid) => {
    setSelectedOrchid(orchid);
    setShow(true);
  }

  return (
    <>
      <Row>
        {orchids.map((orchid) => (
          <Col md={3} className="mb-4" key={orchid.id}>
            <Card className="h-100 shadow-sm">
              <div style={{ overflow: "hidden", height: "400px" }}>
                <Card.Img
                  variant="top"
                  src={orchid.image}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <Card.Body>
                <Card.Title>{orchid.orchidName}</Card.Title>
                <Card.Text>{orchid.category}</Card.Text>
                <Button variant="primary" onClick={() => handleShow(orchid)}>
                  Detail
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedOrchid?.orchidName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            {selectedOrchid && (
                <div>
                    <img 
                        src={selectedOrchid.image} 
                        alt={selectedOrchid.name} 
                        style={{ width: "100%", borderRadius: "5px", marginBottom: "15px" }} 
                    />
                    <p><strong>Type:</strong> {selectedOrchid.type}</p>
                    {selectedOrchid.description && <p>{selectedOrchid.description}</p>}
                </div>
            )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default OrchidList