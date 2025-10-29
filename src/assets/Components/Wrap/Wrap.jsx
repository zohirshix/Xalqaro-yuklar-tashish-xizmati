import React from 'react'
import './Wrap.css'
const Wrap = () => {
  return (
    <div className='wrap'>
      <div className=""></div>
      <div className='container'>
        <div className='wrap__container'>
          <h1 className='wrap__title'>
            We guarantee fast and safe delivery!
          </h1>
          <hr />
          <p className='wrap__text'>
            Our fleet consists of the best-in-class trucks that will deliver your cargo quickly, safely, and on time to wherever you're headed.
            
          </p>
          <button className='wrap__btn'>
            Start with us
          </button>
        </div>
      </div>
    </div>
  )
}

export default Wrap
