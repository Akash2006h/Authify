const API_URL = "http://localhost:5000/api/users";
//signUp
export const signUp = async(userData) => {
     const res = await fetch(`${API_URL}/register`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(userData)


     });
      return res.json();
} 
// logIn

export const login = async(userData) => {
   const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(userData)
   })
   return res.json();
}
//Profile

export const profile = async() => {
   const token = localStorage.getItem("token");
   const res = await fetch(`${API_URL}/profile`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
   });
   return res.json();

}
