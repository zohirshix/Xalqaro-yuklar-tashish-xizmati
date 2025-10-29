import React from 'react'
import './Content.css'
import Kalendar from './Content.img/kalendar.jpg'
import ishchi from './Content.img/ishchi.jpg'
import Bos from './Content.img/bos.jpg'
const Content = () => {
  return (
    <div className='content'>
        <div className='container'>
            <div className='content__container'>
                <ul className='content__list'>
                    <li className='content__item'>
                        <img className='content__img' src={Kalendar} alt="Kalendar" />
                        <h1 className='content__title'>
                        Experience since 2020
                        </h1>
                        <p className='content__text'>
                        In the field of road transportation since
                        </p>

                        <p className='content__text1'>
                            2020
                        </p>
                    </li>


                    <li className='content__item'>
                        <img className='content__img' src={ishchi} alt="Kalendar" />
                        <h1 className='content__title'>
                        High Level of Service
                        </h1>
                        <p className='content__text2'>
                        Professional service and comprehensive approach to each client
                        </p>

                    </li>


                    <li className='content__item'>
                        <img className='content__img' src={Bos} alt="Kalendar" />
                        <h1 className='content__title1'>
                            Top score
                        </h1>
                        <p className='content__text3'>
                        In the field of road transportation since
                        </p>

                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Content