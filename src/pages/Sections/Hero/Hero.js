import React from 'react'
import './Hero.css'
import Button from '../../../components/Button/Button'
import Image from '../../../assets/restaurantchef.jpg'
import { useNavigate } from 'react-router-dom'
import pages from '../../../utils/pages'

const Hero = () => {
  const navigate = useNavigate()
  const onClickReserve = () => {
    navigate(pages.get('reservations').path)
  }

  return (
    <div className='hero-background'>
      <div className='hero'>
        <div>
          <h1 className='title'>Little Lemon</h1>
          <h2 className='subtitle'>Chicago</h2>
          <p>
            Located in vibrant Chicago, Little Lemon blends contemporary style
            with warm, familiar comfort. Our carefully crafted menu showcases
            flavorful bruschettas, juicy burgers, and crisp Greek salads—each
            dish celebrating our passion for culinary excellence.
          </p>
          <Button title={'Reserve a table'} onClick={onClickReserve} />
        </div>

        <img
          className='image'
          src={Image}
          alt='Restarurant food'
          height={200}
          width={200}
        />
      </div>
    </div>
  )
}

export default Hero
