import Carousel from "react-bootstrap/Carousel";
import Image from "react-bootstrap/Image"
import slide1 from "../assets/Slide1.jpg"
import slide2 from "../assets/Slide2.jpg"
import slide3 from "../assets/Slide3.jpg"

function Banner() {
  return (
    <Carousel>
      <Carousel.Item>
        <Image
          style={{ height: "600px" }}
          className="d-block w-100"
          src={slide1}
          alt="Fashiong Collection"
        />
        <Carousel.Caption>
          <h2>FASHION COLLECTION 2026</h2>
          <p>Discover the latest fashion trends for 2026</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <Image
          style={{ height: "600px" }}
          className="d-block w-100"
          src={slide2}
          alt="Summer"
        />
        <Carousel.Caption>
          <h3>SUMMER SALE UP TO 50%</h3>
          <p>Enjoy special discounts on selected products</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <Image
          style={{ height: "600px" }}
          className="d-block w-100"
          src={slide3}
          alt="New Arrials"
        />
        <Carousel.Caption > 
          <h3>NEW ARRIVALS</h3>
          <p>Explore out newest clothing collection</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;
