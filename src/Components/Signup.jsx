import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import axios from "axios";
import { useNavigate,  Link } from "react-router-dom";

const Sign = () => {
      const navigate = useNavigate();
 const [ini , setIni] = useState({
    email:"",
    mobaile:"",
    user : "",
    password : ""
  })
  const token = "7mYRcHKtdLoROeIu";

  const handlesubmit = (values, { resetForm }) => {
      console.log("Success", values);
          localStorage.setItem("userData", JSON.stringify(values));
    axios
      .post("https://generateapi.techsnack.online/api/sign", values, {
        headers: {
          Authorization: token,
        },
      })
      .then(() => {
      alert("sign up completed")
        navigate("/login")
        resetForm();
      })
      .catch((error) => {
        console.log("Status:", error.response?.status);
       console.log(error.response?.data);
      });
  };


  return (
    <div style={{ width: "200px", border:"1px solid black", padding: "10px" }}>
      <h2>Sign UP</h2>

      <Formik initialValues={ini} onSubmit={handlesubmit}>
        <Form>
              <Field name="email" placeholder="Email" />
          <br /><br />
            <Field name="mobaile" type="number" placeholder="Mobaile Number" />
          <br /><br />
          <Field name="user" placeholder="Username" />
          <br /><br />

          <Field name="password" type="password" placeholder="Password" />
          <br /><br />

          <button type="submit">Submit</button>
            <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </Form>
        
      </Formik>
    </div>
  );
};

export default Sign;
