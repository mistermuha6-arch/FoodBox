import { useState } from "react"
import {Menu,ProductCard} from "./Base/Base"
import Catalog from "./Catalog/Catalog"
export default function Card ({onAddProduct}){
   const [info,setInfo] = useState('All')

    const FilterCategories = info === 'All' 
    ? Menu : info === 'Budget' 
    ? Menu.filter(item => item.prise < 3)
     : Menu.filter(item => item.category === info)
     
    return (
        <>
        <div className="menu-container">
            <Catalog currentInfo={info} onChangeCategory={setInfo}></Catalog>
        <div className="Card-gride">
          {FilterCategories.map((burger) => {return <ProductCard
          key={burger.id}
          burger={burger}
          onBuyClick={onAddProduct}
          />})}
          </div></div>
        </>
    )
}