import Card from "react-bootstrap/Card"
import Button from "react-bootstrap/Button"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import orchids from "../data/orchids"

const OrchidList = () => {  
  return (
    <>
      <Row>
        {orchids.map((orchid) => (
          <Col md={3} className="mb-4" key={orchid.id}>
            <Card>
              <Card.Img
                variant="top"
                src={orchid.image}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{orchid.name}</Card.Title>
                <Card.Text>{orchid.type}</Card.Text>
                <Button variant="primary">
                  Detail
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}

export default OrchidList
