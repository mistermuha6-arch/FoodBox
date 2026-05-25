import Modal from './Modal/Modal'
import { useState } from "react"

export default function Header ({card,onRemoveProduct,onClearCart}) {
       const [modal,setModal] = useState(false)
   function OpenModal () {
       setModal(true)
   }
   function CloseModal () {
    setModal(false)
   }
   function handleOrderSumbit(e) {
    e.preventDefault()
    alert('🎉 Заказ успешно оформлен! Наш курьер уже выезжает по указанному адресу.')
    onClearCart()
    CloseModal()
}
   const totalItem =card.reduce((sum,item) => sum + item.quantity,0)
    return (
        <>
        <div className="Heder">
<div className="NameShop"><h1 >FoodBox</h1> <img className="LogoSVG" src="https://img.freepik.com/free-photo/delicious-burgers-us-labor-day_23-2150378693.jpg?semt=ais_hybrid&w=740&q=80" alt="" /></div>
        <div className='Dialog'> <section> 
            < div className="BuyCard" onClick={OpenModal}><button className="ButtonCargStyle"><  img className="Telega" src="https://cdn-icons-png.flaticon.com/512/3770/3770807.png"></img> | Сделать заказ ({totalItem})
        </button></div>
            <Modal open={modal}>
            <h2>Ваш заказ</h2> 
            {card.length === 0 ? (
             <p>Пока что корзина пуста</p>
            ): (<>
            <ul>
                {card.map((item) =>(
                    <li key={item.id}>
                        <strong>{item.name}</strong> - {item.prise} $ x {item.quantity} шт
                        <button style={{cursor:'pointer',backgroundColor:'#28a745',border:'none',margin:'10px',color:'white'}} onClick={() => onRemoveProduct(item.id)}>Удалить</button>
                    </li>
                ))}
            </ul>
            
        <form onSubmit={handleOrderSumbit} style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <h3>Оформление доставки</h3>
                                    <input type="text" placeholder="Адрес доставки" required style={{ padding: '5px' }} />
                                    <input type="text" placeholder="Номер карты (16 цифр)" pattern="\d{16}" maxLength="16" required style={{ padding: '5px' }} />
                                    <button type="submit" style={{ padding: '8px', backgroundColor: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}>
                                        Подтвердить заказ
                                    </button>
                                </form>
                            </>
        )}
            <button style={{cursor:'pointer'}} className='CloseModal' onClick={() => {CloseModal()}}>Закрыть корзину</button>
            </Modal>
         </section></div>
</div>
        </>
    )
}