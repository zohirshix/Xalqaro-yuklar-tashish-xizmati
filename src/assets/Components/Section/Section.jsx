import React from 'react'
import './Section.css'
const Section = () => {
    return (
        <div className='section'>
            <div className='container'>
                <div className='section__container'>
                    <ul className='section__list'>
                        <li className='section__item'>
                            <h1 className='section__title'>
                                Our Delivery
                            </h1>
                            <h1 className='section__title1'>
                                Your Advantage
                            </h1>

                        </li>
                        <p className='section__text'>
                            The main goal of the company is to provide businesses with high-quality logistics, the most comfortable and reliable movement of cargo to any point in Europe and the CIS.
                        </p>    
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Section