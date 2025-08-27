import React from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {useNavigate} from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    return ( 
    <div className="Login-cont">
        <h2>Signin to your</h2>
        <h2>PopX account</h2>
        <p>Lorem ipsum dolor sit amet.</p>
        <p>consectetur adipisicing elit.</p>
        <form>
        <TextField
          id="outlined-E-mail-input"
          label="Enter email address"
          type="email"
          autoComplete="current-password"
        />
        <br></br><br></br>
        <TextField
          id="outlined-password-input"
          label="Enter Password"
          type="password"
          autoComplete="current-password"
        />
        </form>
        <br></br><br></br>
        <Button variant="contained" onClick={()=>navigate('/Profile')}>Login</Button>
    </div> );
}

export default Login;