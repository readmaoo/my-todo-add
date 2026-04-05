import{useEffect,useRef} from 'react';
export default function Modal({ value,value2,setActive }) {
    const total = value2.reduce((prev, s) => {
    const priceNumber = parseInt(s.price.replace(/\D/g, ''), 10);
    return prev + (priceNumber * s.quantity);
}, 0);
    const modal = useRef()
        useEffect(()=>{
        const listener = (e)=>{
        if(!modal.current || modal.current.contains(e.target)) return
            setActive(false)
        }
        document.addEventListener('mousedown',listener)
        return () =>{
            document.removeEventListener('mousedown',listener)
        }
         },[modal])
    if (!value) return null; 
    return (
        <div style={{
            position: "fixed",
            top: 0, left: 0,
            width: "100%", height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)", 
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
        }}>
            <div style= {{
                width: "400px",
                height: "80vh",
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "20px",
                overflowY: "auto"
            }} ref={modal}>
                <h2>Your backed</h2>
                {value2.length > 0 && value2.map(s => 
                   <div key={s.id} style={{
                        display: 'flex',
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        padding: '10px 0',
                        borderBottom: '1px solid #f0f0f0'
                    }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <img src={s.image} style={{
                            height: "50px",
                            width: "50px",
                            objectFit: "contain",
                            borderRadius: "4px",
                            backgroundColor: "#f9f9f9"
                            }}/>
                            <span style={{ fontSize: '14px', fontWeight: '500' }}>{s.title}</span>
                        </div>
                        <b style={{ color: '#ff4d6d' }}>{s.price}</b>
                        <b>X{s.quantity}</b>
                    </div>
                )}
                <span><h2>Total Price - {total.toLocaleString()} ₽ </h2></span>
            </div>
        </div>
    );
}