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
        setStuff([...stuff,product])
    }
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
                 amount = {stuff.length}
                 modal = {modalIsActive}/>
                <Modal value = {active}
                value2 = {stuff}/>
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
