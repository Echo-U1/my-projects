import { useState } from "react";
import Shop from "./Shop";
import AdminPanel from "./AdminPanel";

export default function Login() {
  let items = [
    { id: 1, name: "Grapes", price: 50 },
    { id: 2, name: "Orange", price: 20 },
    { id: 3, name: "Pickles", price: 40 },

  ];

  let account = [
    { id: 1, username: "customer", password: "customer", role: "customer" },
    { id: 2, username: "admin", password: "admin", role: "admin" },
    { id: 3, username: "customer2", password: "customer2", role: "customer" },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const [enteredUsernames, setEnteredUsernames] = useState("");
  const [enteredPasswords, setEnteredPasswords] = useState(""); // Fixed typo

  function getUsernames(event) {
    setEnteredUsernames(event.target.value);
  }

  function getPasswords(event) {
    setEnteredPasswords(event.target.value); // Fixed typo
  }

  function handleLogin(){
    account.map((account) => {
        if(account.username === enteredUsernames && account.password === enteredPasswords){
            setIsLoggedIn(true)
            setRole(account.role)
        }
    }
  
    ) 
  }

  function renderLogin() {
    return (
      <div>
        <h1>Login:</h1>
        Username: <input type="text" placeholder="username" id="username" onChange={getUsernames} /> <br />
        Password: <input type="password" placeholder="password" id="password" onChange={getPasswords} /> <br />
        <button onClick={handleLogin}>Login</button> {/* Added login button */}
      </div>
    );
  }

  function renderShop() {
    return <Shop isLoggedIn={isLoggedIn} items={items} />;
  }

  function renderAdmin() {
    return (
      <AdminPanel 
        isLoggedIn={isLoggedIn} 
        accounts={account} // Ensure prop name matches
      />
    );
  }

  if (!isLoggedIn) {
    return renderLogin();
  } else {
    if (role === "admin"){
        return renderAdmin()
    }
    else{
        return renderShop();
    } 
     
  }
}
