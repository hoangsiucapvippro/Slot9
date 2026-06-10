import { Navbar, Container, Nav } from "react-bootstrap";

function Head() {
  return (
    <Navbar expand="lg">
      <Container>
        <Navbar.Brand>SHOP FASHION</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav>
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">Products</Nav.Link>
            <Nav.Link href="#">Men</Nav.Link>
            <Nav.Link href="#">Women</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>            
          </Nav>
          <div>

          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default Head;
