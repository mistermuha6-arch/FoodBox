import { useState } from 'react'
import { Menu } from '../Base/Base'
import './Catalog.css'

export default function ({ currentInfo, onChangeCategory })
{
    return(
        <>
        <div className="Menu">
        <button className='All' onClick={() => onChangeCategory('All')}>Все меню</button>
        <button className='Burger' onClick={() => onChangeCategory('Burger')}>Бургеры</button>
        < button className='Vegan' onClick={() => onChangeCategory('Vegan')}>Веганская еда</button>
        <button className='Sides' onClick={() => onChangeCategory('Sides')}>Закуски</button>
        <button className='Budget' onClick={() => onChangeCategory('Budget')}>До 3$</button>
        <button className='drinks' onClick={() => onChangeCategory('drinks')}>Напитки</button>
       </div>

        </>
    )
}