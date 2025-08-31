import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Register(){
    const navigate=useNavigate();
    const [errMessage,setErrMessage]=React.useState("");
    const [userDetails,setUserDetails]=React.useState({username:"",password:""});
    async function handleSubmit(e){
        e.preventDefault();
        const {username,password}=userDetails;
        const response=await axios.post("/api/register",{username,password});
        if(response.data.success){
            alert("you have successfully registered to Notes Keeper App");
            navigate("/notes");
        }else{
            setErrMessage("failure to register to Notes Keeper App");
            alert(errMessage);
        }
    }
    const handleChange=(e)=>{
        const {value,name}=e.target;
        setUserDetails(prev=>({
            ...prev,
            [name]:value
        }));
    }
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="username">Username</label>
            <input type="text" name="username" id="username" onChange={handleChange} value={userDetails.username} />
            <label htmlFor="password">Enter Your Password</label>
            <input type="password" name="password" id="password" onChange={handleChange} value={userDetails.password} />
            <button type="submit">Submit</button>
        </form>
    )
}