import Signup from "./Signup.js"
import Login from "./Login.js";
import Profile from "./Profile.js";
import { Route, Routes } from "react-router-dom";



function App() {
  return (
    <div>
      <h1>authDemo (Fetch)</h1>
      <Routes>
      <Route path="/" element ={<Signup />} />
      <Route path = "/login" element = {<Login />} />
     <Route path="/profile" element = {<Profile />} />
      </Routes>
    </div>
   
  );
}

export default App;
