import React, { useState } from "react";
import axios from "axios";

function DeleteLeave() {
  const [empId, setEmpId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`https://employee-leave-backend-1.onrender.com/leaves/${empId}`);
      setMsg(res.data.msg);
    } catch {
      setMsg("Error deleting leave");
    }
  };

  return (
    <div className="form-card">
      <h2>Delete Leave</h2>
      <input placeholder="Employee ID" value={empId} onChange={e => setEmpId(e.target.value)} />
      <button onClick={handleDelete}>Delete</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default DeleteLeave;
