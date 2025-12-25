import React, { useState } from "react";
import "./loginsignup.css";
import email_icon from '../assets/email.png';
import password_icon from '../assets/password.png';
import person_icon from '../assets/person.png';

const LoginSignUp=()=>{

  const [action,setAction]=useState("Login");
  return(
   <div className="container" >
    <div className="header">
      <div className="text">{action}</div>
      <div className="underline"></div>
       </div>
       <div className="inputs">
        {action==="Login"?<div></div>:<div className="input">
          <img src={person_icon} alt="" />
          <input type='text' placeholder="Name" />
        </div>}
        
        <div className="input">
          <img src={email_icon} alt="" />
          <input type='email' placeholder="Email"/>
        </div>
        <div className="password">
          <img src={password_icon} alt="" />
          <input type='text' placeholder="Password"/>
        </div>
       </div>
       {action==="Sign Up"?<div></div>:<div className="forget-password">Lost password?<span>Click here</span></div>}
       
       <div className="submit_container">
        <div className={action==="Login"?"submit gray":"submit"} onClick={()=>setAction("Sign Up")}>Sign Up</div>
        <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>setAction("Login")}>Login</div>

       </div>
   </div>
  );
}
export default LoginSignUp;
