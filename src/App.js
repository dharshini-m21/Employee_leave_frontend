import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import AddLeave from "./components/AddLeave";
import UpdateLeave from "./components/UpdateLeave";
import DeleteLeave from "./components/DeleteLeave";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="container">
        <h1 className="title">Employee Leave Management</h1>
        <nav className="navbar">
          <Link to="/">View Leaves</Link>
          <Link to="/add">Add Leave</Link>
          <Link to="/update">Update Leave</Link>
          <Link to="/delete">Delete Leave</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddLeave />} />
          <Route path="/update" element={<UpdateLeave />} />
          <Route path="/delete" element={<DeleteLeave />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
