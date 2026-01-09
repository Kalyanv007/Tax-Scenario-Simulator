function Todo() {
    return (
        <div style={{ color: "red", alignItems: "center",display: "flex",flexDirection: "column",border:"2px" ,height:"200vh"}}>
            <ul style={{ listStyle: "square", alignItems: "center",border:"2px solid black",borderRadius: "8px", padding:"10px",listStylePosition:"inside"}}>
                <li style={{ fontSize: "12px" }}>brush</li>
                <li style={{ fontSize: "12px" }}>go to class</li>
                <li style={{ fontSize: "12px" }}>eat lunch</li>
                <li style={{ fontSize: "12px" }}>sleep</li>
                <li style={{ fontSize: "12px" }}>write notes</li>
                <li style={{ fontSize: "12px" }}>complete react project</li>
                <li style={{ fontSize: "12px" }}>talk to parents</li>

            </ul>
        </div>  
    );

}
export default Todo;