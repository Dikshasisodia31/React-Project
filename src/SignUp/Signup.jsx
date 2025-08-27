import React from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {useNavigate} from "react-router-dom";
import { useState } from "react";

function SignUp() {
    const navigate = useNavigate();
    let [name , setName] = useState("");
    let [email , setEmail] = useState("");
    let [phone , setPhone] = useState("");
    let [password , setPassword] = useState("");
    let [company , setCompany] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
    }

    return ( 
    <div className="Signup-cont">
        <div className="form">
        <h2>Create your</h2>
        <h2>PopX account</h2>
        <form onSubmit={handleSubmit}>
           <TextField
                     id="outlined-Full-name-input"
                     label="Name"
                     type="text"
                     value={name}
                     autoComplete=""
                     onChange={(e) => setName(e.target.value)}
                   />
                   <br></br><br></br>
           <TextField
                     id="outlined-phone-no-input"
                    label = "Phone-Number"
                     type="text"
                     value={phone}
                     autoComplete=""
                     onChange={(e) => setPhone(e.target.value)}
                   />
                   <br></br><br></br>
           <TextField
                     id="outlined-E-mail-input"
                     label="Email"
                     type="email"
                     value={email}
                     autoComplete=""
                     onChange={(e) => setEmail(e.target.value)}
                   />
                   <br></br><br></br>
           <TextField
                     id="outlined-password-input"
                     label="Password"
                     type="password"
                     value={password}
                     autoComplete=""
                     onChange={(e) => setPassword(e.target.value)}
                   />
                   <br></br><br></br>
           <TextField
                     id="outlined-company-name-input"
                     label="Company"
                     type="text"
                     value={company}
                     autoComplete=""
                     onChange={(e) => setCompany(e.target.value)}
                   />
                   <br></br><br></br>
             <Button variant="contained" onClick={()=>navigate('/Profile')}>Create Account</Button>
        </form>
        </div>
    </div> 
    );
}

export default SignUp;