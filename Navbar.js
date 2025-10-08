import React from "react";

function Navbar(){
return(
    <nav style={{padding: '20px', backgroundColor: '#333',
    }}>
        <ul style={{display:'flex', flexstyle: 'none', gap: '20px'}}>
            <li>Home</li>
            <li>About</li>
            <li>Contacts</li>
        </ul>
    </nav>
);
}
export default Navbar;