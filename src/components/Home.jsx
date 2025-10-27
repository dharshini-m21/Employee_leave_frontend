import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    axios.get("https://employee-leave-backend-1.onrender.com/leaves").then(res => setLeaves(res.data));
  }, []);

  return (
    <div className="page">
      <h2>All Leave Requests</h2>
      <div className="card-container">
        {leaves.length === 0 ? (
          <p>No leave records found.</p>
        ) : (
          leaves.map((l, i) => (
            <div key={i} className="card">
              <h3>{l.empName} ({l.empId})</h3>
              <p><b>Type:</b> {l.leaveType}</p>
              <p><b>From:</b> {l.fromDate} <b>To:</b> {l.toDate}</p>
              <p><b>Reason:</b> {l.reason}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
