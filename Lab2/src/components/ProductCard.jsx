import { Button, Card } from "react-bootstrap";

function ProductCard({ img, name, price }) {
  return (
    <Card className="m-3" style={{ width: "18rem" }}>
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>{price}</Card.Text>
        <Button>Add to Cart</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;