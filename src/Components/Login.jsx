import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [ini , setIni] = useState({
      user : "",
      password : ""
    })
  const navigate = useNavigate();
  const token = "7mYRcHKtdLoROeIu";

  const handlesubmit = (values, { resetForm }) => {

  if (values.user === "" || values.password === "") {
    alert("Fill up data");
    return;
  } 

  axios
    .get("https://generateapi.techsnack.online/api/sign", {
      headers: {
        Authorization: token,
      },
    })
    .then((res) => {

      const userFound = res.data.Data.filter(
        (item) =>
          item.user === values.user &&
          item.password === values.password
      );

    if (userFound.length > 0) {
  alert("Login Successful");

  
  localStorage.setItem(
    "loginUser",
    JSON.stringify(userFound[0])
  );

  resetForm();
  navigate("/Dashboard");
} else {
        alert("Wrong username or password");
      }
    })
    .catch((error) => {
      console.log(error);
    });
};



  return (
    <div style={{ width: "200px", border:"1px solid black", padding: "10px" }}>
      <h2>Login</h2>

      <Formik initialValues={ini} onSubmit={handlesubmit}>
        <Form>
          <Field name="user" placeholder="Username" />
          <br /><br />

          <Field name="password" type="password" placeholder="Password" />
          <br /><br />

          <button type="submit">Submit</button>
          <p>Create have account<Link to="/signup">Signup</Link></p>
        </Form>
        
      </Formik>
    </div>
  );
};

export default Login;
