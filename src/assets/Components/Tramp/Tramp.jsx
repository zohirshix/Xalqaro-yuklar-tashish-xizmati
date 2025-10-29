import React from 'react'
import './Tramp.css'
const Tramp = () => {
    return (
        <div className='Tramp'>
            <div className='container'>
                <div className='Tramp__container'>
                    <h1 className='Tramp__title'>
                        About Us
                    </h1>
                    <p className='Tramp__text'>
                        A dynamically developing company that has been in the cargo transportation market for more than 5 years. Our direction is cargo transportation by road across Europe, Russia, Turkey and CIS countries.
                    </p>
                    <h2 className='Tramp__title1'>
                        Our Advantages
                    </h2>
                    <p className='Tramp__text1'>
                        Cargo vehicles from 1 to 22 tons.
                    </p>

                    <p className='Tramp__text1'>
                        Really competitive rates. Transportation and forwarding of cargo of any complexity.
                    </p>
                    <p className='Tramp__text1'>
                        Consulting support during loading/unloading.
                    </p>
                    <p className='Tramp__text1'>Customs broker assistance.</p>
                    <p className='Tramp__text1'>We work with legal entities and individual entrepreneurs.</p>
                    <p className='Tramp__text1'>Any form of payment.</p>
                    <ul className='Tramp__list'>
                        <li className='Tramp__item'>
                            <p className='Tramp__text2'>Transit delivery (consolidated transportation) is always savings. The customer pays for delivery only one way, not for the entire mileage of the car. -30% of the delivery cost.</p>
                            <p className='Tramp__text2'>At the same time, the advantages of a large transport company remain, such as: reliable transport, experienced drivers, proven routes and guaranteed safety of your property.</p>
                            <p className='Tramp__text2'>There is always transport with free space, even when it comes to urgent orders.</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Tramp