
import "./Base.css"
export const Menu = [
    {
      id:1,
      prise:3.50,
      name:'Классический бургер',
      image:"https://menunedeli.ru/wp-content/uploads/2023/07/4523862E-973D-49D0-BE99-2609DDAA5CF4-scaled.jpeg",
      category: "Burger",
      Compound:'Пышная булочка с кунжутом, сочная котлета из 100% говядины, маринованные огурчики, репчатый лук, горчица и фирменный томатный кетчуп.'
    },
    {
      id:2,
      prise:4.99,
      image:"https://static.insales-cdn.com/images/products/1/2594/382020130/large_burger_goviajiy_dvoynoy.jpg",
      name:'Двойной бургер',
      category: "Burger",
      Compound:'Булочка, две сочные говяжьи котлеты, два ломтика плавленый сыра Чеддер, маринованные огурцы, лук, горчица и кетчуп.'
    },
    {
     id:3,
     prise:2.99,
     name:'Хрустящий цыпленок',
     image:"https://static.vkusnyblog.com/img3x4/uploads/2010/05/kurinyi-burger.jpg",
     category: "Burger",
     Compound:'Булочка с кунжутом, нежное куриное филе в хрустящей панировке, свежий салат Айсберг и специальный майонезный соус.'
    },
     {
     id:4,
     prise:5.49,
     name:'Бэкон Барбекю',
     image:"data:image/jpeg;base64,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",
     category: "Burger",
     Compound:'Булочка, говяжья котлета, поджаренный бекон, сыр Чеддер, свежий томат, салат Айсберг и пикантный соус Барбекю с ароматом дымка.'
    },
     {
     id:5,
     prise:4.29,
     name:'Острый Халапеньо',
     category: "Burger",
     image:"https://cdn.foodpicasso.com/assets/2021/11/17/79198ea8790fc401855fa8a6fe0e1bab---jpg_550x550_6c74f_convert.jpg",
     Compound:'Булочка, говяжья котлета, острый перец халапеньо, сыр Чеддер, лук, салат Айсберг и фирменный острый соус чили.'
    },
    {
    id:6,
    name: "Веган Бургер Грин",
    prise: 4.50,
    Compound:"Пышная булочка, котлета из нута и зелени, свежие огурцы, спелые томаты, салат Айсберг и нежный соус Гуакамоле из авокадо.",
    image:"https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=500",
    category:"Vegan"},

    {
    id: 7,
    name: "Картофель фри",
    prise: 1.9,
    Compound: "Обжаренные в растительном фритюре и слегка посоленные палочки отборного картофеля. Хрустящие снаружи, мягкие внутри.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=500",
    category: "Sides"
  },
  {
    id:8,
    name: "Куриные Наггетсы",
    prise: 2.8,
    Compound: "Сочное куриное мясо в хрустящей панировке, обжаренное до золотистой корочки. Идеально с сырным соусом.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=500",
    category: "Sides"
  },
  {
    id: 9,
    name: "Coca-Cola",
    prise: 1.2,
    Compound: "Легендарный освежающий газированный напиток. Подается ледяным. Идеальное дополнение к любому бургеру.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500",
    category: "drinks"
  },
  {
    id: 10,
    name: "Фруктовый сок",
    prise: 1.5,
    Compound: "Натуральный стопроцентный сок из спелых фруктов. Полон витаминов и утренней свежести.",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=500",
    category: "drinks"
  },
  {
    id:11 ,
    name: "Корн-дог",
    prise: 3,
    Compound:"Вкуснейшая сосиска в сочном хрустящем кляре",
    image:"https://yoyu.me/__/images/menuProduct/699301a035f59_w900_png.webp",
    category: "Sides" 
  },
  {
    id:12 ,
    name:"Овощи Гриль",
    prise:3.49,
    Compound:"Запеченные на гриле ломтики сочного болгарского перца, кабачков цукини, баклажанов и шампиньонов с ароматными прованскими травами.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRScrR4e1ZHERuajNz-bfabuw7x3JLOqRVFiQ&s",
     category: "Vegan"
  }
]
export function ProductCard ({burger,onBuyClick}) {
  const {name,Compound,prise,image} = burger
  return(
    < div className="CardBurger">
      <h2 className="burgerName">{name}</h2>
      < div  ><img className="burgerImg" src={image}/></div>
      <h3 className="burgerPrice">${prise}</h3>
      <p className="burgerCompound">{Compound}</p>
      <button className="addToCartBtn" onClick={() => onBuyClick(burger)}>В корзину</button>
    </div>
  )
}