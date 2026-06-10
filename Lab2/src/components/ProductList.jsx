import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";
import products from "../data/products";

function ProductList() {
  return (
    <Row className="m-4">
      {products.map((product) => (
        <Col md={4} key={product.id} className="mb-4">
          <ProductCard
            img={product.img}
            name={product.name}
            price={product.price}
          />
        </Col>
      ))}
    </Row>
  );
}

export default ProductList; 