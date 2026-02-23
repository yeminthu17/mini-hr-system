import { useState } from "react";
import { markAttendance } from "../../api/attendanceApi";

export default function AttendanceForm({ employees, onSuccess }) {
  const [employeeId, setEmployeeId] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("PRESENT");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!employeeId || !date) {
      alert("Select employee and date");
      return;
    }

    try {
      await markAttendance(employeeId, date, status);
      alert("Attendance marked!");
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Failed to mark attendance");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Mark Attendance</h3>

      <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
        <option value="">-- Select Employee --</option>
        {employees.map(emp => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />

      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="PRESENT">PRESENT</option>
        <option value="ABSENT">ABSENT</option>
        
      </select>

      <button type="submit">Mark</button>
    </form>
  );
}
