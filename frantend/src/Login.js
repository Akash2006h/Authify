import React, {useState} from "react";
import {login} from "./api.js";
import { useNavigate } from "react-router-dom";

export default function Login (){
    const [form, setForm] = useState({email:"", password:""});
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
                    const res = await login(form);
                    if(res && res.token){
                        localStorage.setItem("token", res.token);
                        navigate("/profile")
                    }
                    else{
                        setMessage(res.message);
                    }

            
        } catch (error) {
            setMessage("Error: "+ error.message);
        }
    };
    return(
        <div>
             <form onSubmit={handleSubmit}>
                <input
                type = "email"
                placeholder="email"
                onChange={(e) => setForm({...form, email: e.target.value})}
                 />
                <input
                type="password"
                placeholder="Password"
                onChange={(e) => setForm({...form, password: e.target.value})}
                />
                <button type="submit">Login</button>
              

             </form>
               <button onClick={() => navigate("/")}>Go to signUp</button>

             <p>{message}</p>

        </div>
    )

}