export default function Modal({ value,value2 }) {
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
            <div style={{
                width: "400px",
                height: "300px",
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "20px",
            }}>
                <h2>Your backed</h2>
                {value2.length > 0 && value2.map(s => 
                    <div key={s.id}>
                        <span>{s.title}</span> - <b>{s.price}</b>
                    </div>
                )}
            </div>
        </div>
    );
}