import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const navigate=useNavigate();
    const [errMessage,setErrMessage]=React.useState("");
    const [userDetails,setUserDetails]=React.useState({username:"",password:""})
    
    function handleChange(e){
        const {value,name}=e.target;
        setUserDetails(preValue=>({
            ...preValue,
            [name]:value
        }));
    }
    async function handleSubmit(e){
        e.preventDefault();
        try {
            const {username,password}=userDetails;
            const response=await axios.post("/api/login",{username,password});
            if(response.data.success){
                alert("you have successfully login");
                navigate("/notes");
            }else{
                setErrMessage(response.data.err);
            }
        } catch (error) {
            setErrMessage("Failure to login.Try again later");
            console.log("Failure to login",error);
        }
    }
    return(
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <input type="text" name="username" id="username" value={userDetails.username} onChange={handleChange}/>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" value={userDetails.password} onChange={handleChange}/>
                <button type="submit">submit</button>
                {errMessage&&<div>{errMessage}</div>}
            </form>
        </>
    )
}
export default Login;