import './App.css';
import {data} from "../data.js"
import ProductCard from './ProductCard.jsx'
import Backed from "./Backed.jsx"
import { useState } from 'react';
import Modal from "./Modal.jsx";
import Logo from '../assets/Logo.png'


export default function App() {
    const[theme,setTheme] = useState('light')
    const[active,setActive] = useState(false)
    const[inputValue,setInputValue] = useState('')
    const filteredData = data.filter((product)=>product.title.toLowerCase().includes(inputValue))
    function printCardsByRequest(e){
        setInputValue(e.target.value)
    }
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
                backgroundColor:'#2d2d2d',
                height:'70px',
                display:'flex',
                alignItems:"center",

            }}>
                <img src={Logo} alt="Logo" style={{
                    padding:"18px",
                    width: "170px",
                    height:"70px"
                }}/>
                <button onClick={()=> setTheme('dark')} style={{
                    width: "130px",
                    height:"70px",
                    border:"1px solid #454545",
                    backgroundColor: theme == 'dark' ? '#454545' : '#2d2d2d'

                }}>
                    <span style={{
                        color:"#e0dede",
                        fontFamily: '"Montserrat", sans-serif',
                        fontWeight: '600',
                        letterSpacing: '1.3px',
                        fontSize:"20px",
                        }}>Dark</span>
                </button>
                  <button onClick={()=> setTheme('light')} style={{
                    width: "130px",
                    height:"70px",
                    border:"1px solid #454545",
                    backgroundColor: theme == 'light' ? '#454545' : '#2d2d2d'

                }}>
                    <span style={{
                        color:"#e0dede",
                        fontFamily: '"Montserrat", sans-serif',
                        fontWeight: '600',
                        letterSpacing: '1.3px',
                        fontSize:"20px",
                        }}>Light</span>
                </button>
                <div style={{ flexGrow: 1, margin: '0 40px', position: 'relative' }}>
                <input onChange={printCardsByRequest}
                    type="text" 
                    placeholder="Search some stuff...?"  
                    style={{
                        width: '100%',
                        padding: '10px 20px',
                        borderRadius: '20px', 
                        border: 'none',
                        fontSize: '14px',
                        outline: 'none',
                        backgroundColor:"#454545"
                    }}
                />
                </div>
            </div>


            <div className={theme==='dark'? 'dark':'light'}
            style={{ 
                backgroundColor:'var(--bg)',
                display: "grid",
                gridTemplateColumns: "repeat(3, 300px)", 
                gap: "20px",
                justifyContent: "center",               
                padding: "40px 0"                       
                }}
            >
                {filteredData.map(d => <ProductCard 
                onBuy ={()=>Increase(d)}
                key = {d.id}
                title = {d.title}
                price = {d.price}
                image={d.image}
                theme = {theme}
                />)}
                <Backed
                 amount = {Quantity}
                 modal = {modalIsActive}
                 /> 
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
