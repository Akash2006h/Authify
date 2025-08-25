
import React, {useState} from "react";
import { signUp } from "./api.js";
import { useNavigate } from "react-router-dom";
export default function Signup() {
const [form, setForm] = useState({name:"",email:"", password:""});
const [message, setMessage] = useState("");
const navigate = useNavigate();

const submitHandler = async(e) =>{
    e.preventDefault();
    try {
       const res = await signUp(form);
    
      if(res && res.message){
        setMessage(res.message);
        setTimeout(() => navigate("/login"), 1000);
      }
      else{
        setMessage("SignUp Failed");
        
      }      
    } catch (error) {
      setMessage("Error: " +error.message);
    }
   
}
return (
    <div>
     <h2> SignUp </h2>
     <form onSubmit={submitHandler}>
       <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
     <input
     type ="email"
     placeholder="Email"
     onChange={(e) => setForm({ ...form, email: e.target.value})}
     />
     <input
     type = "password"
     placeholder="Password"
     onChange={(e) => setForm ({ ...form, password: e.target.value})}
      />
      <button type="submit">SignUp</button>
     </form>
     <p>{message}</p>
    </div>
);
}

