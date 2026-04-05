export default function ProductCard({title,price,image,onBuy,theme}){
    return(
        <div className={theme === 'dark'? "darkCard" : 'lightCard'}
        style={{
            backgroundColor:'var(--bg)',
            width:"250px",
            border: "var(--border)",
            boxShadow:'var(--box-shadow)'
            
           
        }}>
            <img src= {image} style={{
                width:"100%",
                height:"200px",
                objectFit: "contain",
                backgroundColor:'var(--bg)',
            }}/>
            <h3 style={{
                color:'var(--clr)',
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
                color:'var(--prc)',
                display:"flex",
                justifyContent:"flex-start",
                padding:"8px"
            }}>{price}</p>
            <button onClick ={onBuy} style={{
                    backgroundColor: 'transparent',
                    border: 'var(--btnc)',
                    color: 'var(--btnT)',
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