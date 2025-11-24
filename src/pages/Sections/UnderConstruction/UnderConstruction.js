import React from 'react'
import './UnderConstruction.css'

const UnderConstruction = () => {
  return (
    <div className='container' data-testid='under-construction'>
      <div className='content-wrapper'>
        <div className='icon-wrapper'>
          <svg
            className='construction-icon'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M12 2L2 7L12 12L22 7L12 2Z'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M2 17L12 22L22 17'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M2 12L12 17L22 12'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </div>
        <h1 className='construction-title'>Under Construction</h1>
        <p className='construction-subtitle'>
          We're working hard to bring you something amazing
        </p>
        <div className='progress-bar'>
          <div className='progress-fill'></div>
        </div>
      </div>
    </div>
  )
}

export default UnderConstruction
