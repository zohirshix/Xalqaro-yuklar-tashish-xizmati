import React from 'react'
import './Euro.css'
const Euro = () => {
  return (
    <div className='euro'>
      <div className='container'>
        <div className='euro__container'>
          <ul className='euro__list'>
            <li className='euro__item'>
              <h1 className='euro__title'>
                Our Vehicles
              </h1>
              <h1 className='euro__title1'>
                Euro Truck
              </h1>
            </li>
            <p className='euro__text'>
              up to 21 tons, volume up to 90m³
            </p>

            <li className='euro__item1'>
              <button className='euro__btn'>
                Euro Truck
              </button>

              <button className='euro__btn'>
                Tonar
              </button>

              <button className='euro__btn'>
                Medium-duty
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Euro