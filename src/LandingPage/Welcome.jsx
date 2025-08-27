import React from "react";
import Button from '@mui/material/Button';
import { useNavigate } from "react-router-dom";



function Welcome() {
    const navigate = useNavigate();
    return (
        <div className="welcome-cont">

            <h1>Welcome to PopX</h1>
            <p className="text-muted">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>

            <Button variant="contained" className="btn1" onClick={() => navigate("/SignUp")}>Create Account</Button>
            <br></br><br></br>
            <Button variant="contained" className="btn" onClick={() => navigate("/Login")}> Already Registered ? Login</Button>
        </div>
    );
}

export default Welcome; 