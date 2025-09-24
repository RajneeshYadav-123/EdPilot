import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import ProfilePage from "./pages/Profile";
import Test from "./pages/test";
import UniLogin from "./pages/InstituteLogin";
import UniSignup from "./pages/InstituteSignup";
import TopCollegesUP from "./pages/colleges";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/LoginPage" element={<LoginPage />} />

        /* <Route path="/SignupPage" element={<SignupPage />} /> */
          <Route path="/ProfilePage" element={<ProfilePage />} />
          <Route path="/assessments" element={<Test />} />
          <Route path="/uniLogin" element={< UniLogin/>} />
          <Route path="/uniSignup" element={< UniSignup/>} />
          <Route path="/colleges" element={< TopCollegesUP/>} />
      </Routes>
    </Router>
  );
}

export default App;
