import React, { useState } from "react";
import axios from "axios";

function UpdateLeave() {
  const [msg, setMsg] = useState("");
  const [leave, setLeave] = useState({
    empId: "",
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: ""
  });

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`https://employee-leave-backend-1.onrender.com/leaves/${leave.empId}`, leave);
      setMsg(res.data.msg);
    } catch (e) {
      setMsg("Error updating leave");
    }
  };

  return (
    <div className="form-card">
      <h2>Update Leave</h2>
      <input placeholder="Employee ID" value={leave.empId} onChange={e => setLeave({ ...leave, empId: e.target.value })} />
      <input placeholder="Leave Type" value={leave.leaveType} onChange={e => setLeave({ ...leave, leaveType: e.target.value })} />
      <input type="date" value={leave.fromDate} onChange={e => setLeave({ ...leave, fromDate: e.target.value })} />
      <input type="date" value={leave.toDate} onChange={e => setLeave({ ...leave, toDate: e.target.value })} />
      <textarea placeholder="Reason" value={leave.reason} onChange={e => setLeave({ ...leave, reason: e.target.value })}></textarea>
      <button onClick={handleUpdate}>Update</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default UpdateLeave;
