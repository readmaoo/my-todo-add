export default function ProductCard({title,price,image,onBuy}){
    return(
        <div className="Card"
        style={{
            width:"250px",
            border: "1px solid #e1dede",
            boxShadow:'0 4px 8px rgba(0,0,0,0.1)'
            
           
        }}>
            <img src= {image} style={{
                borderRadius:"10%",
                width:"90%",
                height:"200px",
                objectFit: "contain"
            }}/>
            <h3 style={{
                color:"#080154",
                display:"flex",
                justifyContent:"flex-start",
                padding:"8px"
            }
            }>{title}</h3>
            <div style={{
                display:"flex",
                justifyContent:"space-between",
                alignItems:"center"
            }}>
            <p style={{
                fontSize:"18px",
                fontWeight:'bold',
                color:"red",
                display:"flex",
                justifyContent:"flex-start",
                padding:"8px"
            }}>{price}</p>
            <button onClick ={onBuy} style={{
                    backgroundColor: 'transparent',
                    border: '1px solid #ff4d6d',
                    color: '#ff4d6d',
                    margin: '10px',
                    padding: "8px 20px",
                    borderRadius: '4px',
                    textTransform: 'uppercase',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
            }}>Buy now</button></div>
        </div>
    )

}