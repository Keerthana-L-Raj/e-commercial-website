import React from 'react'
import { Link } from 'react-router-dom'
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from '../components/ExampleCarouselImage';

function LandingPage() {
  return (
    <div>

      <Carousel>
      <Carousel.Item>
        <ExampleCarouselImage text="First slide" imgUrl='https://img.freepik.com/premium-vector/realistic-beauty-offer-sale-banner_52683-94981.jpg?w=2000' />
        <Carousel.Caption>
          <Link to={'/products'}>
      <button className='bg-dark text-white shadow border rounded p-3'>View Our Products</button>
      </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage text="Second slide" imgUrl='https://i.pinimg.com/originals/cc/b3/4f/ccb34f51bba6597deec3bf36ed654315.gif' />
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage text="Third slide" imgUrl='https://i.pinimg.com/originals/75/1d/2b/751d2b30f041d6a7ec336dbdef797311.jpg' />
      </Carousel.Item>
    </Carousel>

    </div>
  )
}

export default LandingPage