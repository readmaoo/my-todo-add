import cartIcon from '../assets/shopping-cart.jpg';
export default function Backed({amount,modal}){
    return(
    <button onClick={modal} style={{
        position: "fixed",     
        bottom: "30px",         
        right: "30px",                    
        height: "60px",        
        width: "60px",
        borderRadius: "50%",    
        backgroundColor:'transparent',
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        border: "0px solid grey",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        cursor: "pointer"
    }}>
        { amount > 0 ? <div style={{
            position:"absolute",
            borderRadius:"50%",
            backgroundColor:"red",
            width:"15px",
            height:"15px",
            zIndex:1000,
            color:'white',
            bottom: "40px",         
            right: "0px"
        }}>
            {amount}
        </div> : ""}
        <img src={cartIcon} style={{
            width:"90%",
            height:"90%",
            borderRadius: "50%"
        }}/>
    </button>
    )
}