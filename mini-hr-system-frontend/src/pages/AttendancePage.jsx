import { useEffect, useState } from "react";

import { markAttendance, fetchAttendance } from "../api/attendanceApi";

export default function AttendancePage() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");

  const [date, setDate] = useState("");
  const [status, setStatus] = useState("PRESENT");

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [attendanceList, setAttendanceList] = useState([]);

  // Load employees once
  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const res = await fetch("http://localhost:8080/employees");
    const data = await res.json();
    setEmployees(data);
  };

  // MARK attendance
  const handleMark = async () => {
    if (!selectedEmployeeId || !date) {
      alert("Select employee and date");
      return;
    }

    try {
      await markAttendance(selectedEmployeeId, date, status);
      alert("Attendance marked");
    } catch (err) {
      alert(err.message);
    }
  };

  // VIEW attendance
  const handleLoad = async () => {
    if (!selectedEmployeeId || !fromDate || !toDate) {
      alert("Select employee and date range");
      return;
    }

    try {
      const data = await fetchAttendance(
        selectedEmployeeId,
        fromDate,
        toDate
      );
      setAttendanceList(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="page attendance-page">
  <h2 className="title">Attendance</h2>

  {/* MARK ATTENDANCE */}
  <div className="card attendance-section">
    <h3>Mark Attendance</h3>

    <div className="attendance-controls">
      <select
        value={selectedEmployeeId}
        onChange={(e) => setSelectedEmployeeId(e.target.value)}
      >
        <option value="">Select Employee</option>
        {employees.map(emp => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="PRESENT">PRESENT</option>
        <option value="ABSENT">ABSENT</option>
      </select>

      <button className="btn btn-edit" onClick={handleMark}>Mark</button>
    </div>
  </div>

  {/* VIEW ATTENDANCE */}
  <div className="card attendance-section">
    <h3>View Attendance</h3>

    <div className="filter-row">
      <select
        value={selectedEmployeeId}
        onChange={(e) => setSelectedEmployeeId(e.target.value)}
      >
        <option value="">Select Employee</option>
        {employees.map(emp => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
      />

      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
      />

      <button className="btn btn-edit" onClick={handleLoad}>
        Load
      </button>
    </div>

    <table className="table attendance-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {attendanceList.length === 0 ? (
          <tr>
            <td colSpan="2">No records</td>
          </tr>
        ) : (
          attendanceList.map(a => (
            <tr key={a.id}>
              <td>{a.date}</td>
              <td>{a.status}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>
  );
}
