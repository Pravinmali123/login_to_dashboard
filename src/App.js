import { BrowserRouter, Routes, Route ,Navigate } from "react-router-dom";
import Login from "./Components/Login";
import Sign from "./Components/Signup";

import Dashboard from "./Components/Dashboard";



function App() {
  

  return (
    <BrowserRouter>
      <Routes>

       
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Sign />} />

       
        <Route
          path="/dashboard"
          element={
            <Dashboard />
          }
        />

 

      </Routes>
    </BrowserRouter>
  );
}

export default App;


