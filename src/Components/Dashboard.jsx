import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from "axios";
const Dashboard = () => {
   const [userName, setUserName] = useState("");
   const [users, setusers] = useState([]);

     useEffect(() => {
    const data = JSON.parse(localStorage.getItem("loginUser"));
    if (data) {
      setUserName(data.user);
    }
  }, []);

  const token = "7mYRcHKtdLoROeIu";
     useEffect(() => {
      const data = JSON.parse(localStorage.getItem("loginUser"));
    axios
    .get("https://generateapi.techsnack.online/api/sign", {
      headers: {
        Authorization: token,
      },
    })
      .then((res) => {
          console.log(res.data.Data)
            const filteredUsers = res.data.Data.filter(
          (item) => item.user !== data.user
        );

        setusers(filteredUsers);
      
       
      })
      .catch((error) => {
       console.log(error);
      });
  }, []);

  

   const navigate = useNavigate();
  const hendleclear = () =>{
     localStorage.removeItem("loginUser");
    navigate("/login");
  }
  return (
   <>
    <div><h1>Welcome to Dashboard to:  { userName }</h1>
      <h2>Total Users: {users.length}</h2>

      {users.map((item, index) => (
        <div key={item._id}>
          <p>
            {index + 1}. Email: {item.email}
            <br />
            Username: {item.user}
          </p>
          <br />
        </div>
      ))}
  
    <button onClick={hendleclear}>Logout</button>
    </div>
   </>
   
  )
}

export default Dashboard