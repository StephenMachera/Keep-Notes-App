import React from "react"; 
import { Link, Links } from "react-router-dom";

function Navbar(){
    return(
        <>
            <div className="navBar"> 
                <h1>Note Keeper</h1>
                <ul>
                    <li><Link to="/login">login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                </ul>
            </div>
        </>
    )
}

export default Navbar;