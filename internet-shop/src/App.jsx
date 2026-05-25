import { useEffect, useState } from 'react'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Componets/Header'
import Catalog from './Componets/Catalog/Catalog'
import Card from './Componets/Card'
import BascetCard from './Componets/Basket/BascetCard'

function App() {
 const [card,SetCard] = useState(() => {
  const savedCard = localStorage.getItem('foodBox_card')
  return savedCard ? JSON.parse(savedCard):[]})

useEffect(() => {
  localStorage.setItem('foodBox_card', JSON.stringify(card))
},[card])

 function GetTowar(product) {
  SetCard((prevCard) => {
    const searchIt = prevCard.find(item => item.id === product.id)
    if(searchIt){
      return prevCard.map(item => item.id === product.id ? {... item,quantity: item.quantity + 1}: item)
    }
    return [...prevCard, {...product,quantity :1 }]
  })
 }
 function RemoveTovar(productId) {
  SetCard((prevCard) => {
    const searchIt = prevCard.find(item => item.id === productId)
    if(searchIt && searchIt.quantity > 1)
    {return prevCard.map(item => item.id === productId ? {... item,quantity: item.quantity - 1}: item)}else
      {return prevCard.filter(item => item.id !== productId)}
  })
 }
 function ClearCart() {
   SetCard([])
 }
  return (
    <>
    <Header 
    onRemoveProduct={RemoveTovar} 
    onClearCart={ClearCart}
    card={card}/>
    <hr></hr>
    <Card onAddProduct={GetTowar}/>
    <BascetCard SetCard={SetCard}/>
    </>
  )
}

export default App
