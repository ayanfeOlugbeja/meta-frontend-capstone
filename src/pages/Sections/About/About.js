import React from 'react'
import './About.css'
import Image from '../../../assets/restauranfood.jpg'
import ImageRestaurant from '../../../assets/restaurant.jpg'

const About = () => {
  return (
    <div className='about'>
      <div>
        <h1 className='about-title'>Little Lemon</h1>
        <h2 className='about-subtitle'>Chicago</h2>
        <p className='about-description'>
          Located in vibrant Chicago, Little Lemon blends contemporary style
          with warm, familiar comfort. Our carefully curated menu showcases
          fresh bruschettas, juicy burgers, and crisp Greek salads—each dish
          reflecting our passion for culinary craftsmanship. Using
          locally-sourced ingredients, our talented chefs create meals that
          satisfy both taste and spirit. Perfect for date nights, family
          gatherings, or casual meetups with friends, Little Lemon offers an
          exceptional dining experience in the heart of Chicago.
        </p>
      </div>

      <img
        className='about-image-bruchetta'
        src={ImageRestaurant}
        alt='Restarurant food'
        height={200}
        width={200}
      />
      <img
        className='about-image-restaurant'
        src={Image}
        alt='Restarurant food'
        height={200}
        width={200}
      />
    </div>
  )
}

export default About
