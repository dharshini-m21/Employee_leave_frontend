import React, { useState } from "react";
import axios from "axios";

function AddLeave() {
  const [msg, setMsg] = useState("");
  const [leave, setLeave] = useState({
    empId: "",
    empName: "",
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: ""
  });

  const handleAdd = async () => {
    try {
      const res = await axios.post("https://employee-leave-backend-1.onrender.com/leaves", leave);
      setMsg(res.data.msg);
      setLeave({ empId: "", empName: "", leaveType: "", fromDate: "", toDate: "", reason: "" });
    } catch (e) {
      setMsg("Error adding leave");
    }
  };

  return (
    <div className="form-card">
      <h2>Add Leave</h2>
      <input placeholder="Employee ID" value={leave.empId} onChange={e => setLeave({ ...leave, empId: e.target.value })} />
      <input placeholder="Employee Name" value={leave.empName} onChange={e => setLeave({ ...leave, empName: e.target.value })} />
      <input placeholder="Leave Type" value={leave.leaveType} onChange={e => setLeave({ ...leave, leaveType: e.target.value })} />
      <input type="date" value={leave.fromDate} onChange={e => setLeave({ ...leave, fromDate: e.target.value })} />
      <input type="date" value={leave.toDate} onChange={e => setLeave({ ...leave, toDate: e.target.value })} />
      <textarea placeholder="Reason" value={leave.reason} onChange={e => setLeave({ ...leave, reason: e.target.value })}></textarea>
      <button onClick={handleAdd}>Submit</button>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default AddLeave;
