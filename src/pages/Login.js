import React, { useState } from "react";
import Styles from './Login.module.css';


 function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "hiba" && password === "1234") {
      alert("Login Successful ✅");
    } else {
      alert("Error: Invalid Username or Password ❌");
    }
  };

  return (
    <form className={Styles.mainbox} onSubmit={handleSubmit} >
      <h2 style={{marginTop:"20px",marginLeft:"80px"}}>Login Form</h2>
      <input className={Styles.input}
        placeholder="Username" 
        value={username} 
        onChange={e => setUsername(e.target.value)} 
        required 
      />
      <br /><br />
      <input className={Styles.input}
        placeholder="Password" 
        type="password" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
        required 
      />
      <br /><br />
      <button className={Styles.btn} type="submit">Login</button>
    </form>
  );
} export default Login

