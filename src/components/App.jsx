import {data} from "../data.js"
import ProductCard from './ProductCard.jsx'
import Backed from "./Backed.jsx"
import { useState } from 'react';
import Modal from "./Modal.jsx";

export default function App() {
    const[active,setActive] = useState(false)
    function modalIsActive(){
        setActive(!active)
    }
    const [stuff,setStuff] = useState([])

    function Increase(product){
        setStuff( Prevstuff =>{
            const exist = Prevstuff.find(item => item.id === product.id)
            if(exist){
                return Prevstuff.map(item => 
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
        }
        return [...Prevstuff, { ...product, quantity: 1 }];
    });
        }
        const Quantity = stuff.reduce((sum, item) => sum + item.quantity, 0);
    return(
        <div>
            <div className = "Header" style={{
                backgroundColor:'black',
                height:'70px',
                display:'flex',
                alignItems:"center",
                justifyContent:'center',
            }}>
                <h1 style = {{
                    color:"grey"
                }}>Welcome to the my store</h1>
            </div>
            <div className="mainBody"
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 300px)", 
                gap: "20px",
                justifyContent: "center",               
                padding: "40px 0"                       
                }}
            >
                {data.map(d => <ProductCard 
                onBuy ={()=>Increase(d)}
                key = {d.id}
                title = {d.title}
                price = {d.price}
                image={d.image}

                />)}
                <Backed
                 amount = {Quantity}
                 modal = {modalIsActive}/> 
                <Modal value = {active}
                value2 = {stuff} 
                setActive={setActive}
                quantity={Quantity}/>
            </div>
            <div className="footer" style={{
                backgroundColor:'black',
                height:'40px',
                display:'flex',
                alignItems:"center",
                justifyContent:'center'

            }}>
                <p style = {{
                    color:"grey"
                }}>Writed by readmao 2025</p>
            </div>
        </div>
    )
}
