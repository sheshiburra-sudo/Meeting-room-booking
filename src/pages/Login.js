import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

const navigate = useNavigate();

const [username,setUsername]=useState("");
const [password,setPassword]=useState("");

const login=()=>{

if(username==="admin" && password==="1234"){
navigate("/dashboard");
}
else{
alert("Invalid Login");
}

}

return(

<div className="login">

<div className="login-box">

<h2>Meeting Room Login</h2>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={login}>
Login
</button>

</div>

</div>

)

}

export default Login;