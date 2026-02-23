import { useEffect, useState } from "react";
import { fetchEmployees } from "../api/employeeApi";
import { fetchTodayAttendance } from "../api/attendanceApi";

export default function HomePage() {
  const [employees, setEmployees] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const employeeData = await fetchEmployees();
        const todayData = await fetchTodayAttendance();

        setEmployees(employeeData);
        setTodayAttendance(todayData);
      } catch (err) {
        console.error("Dashboard load error:", err);
      }
    }

    loadData();
  }, []);

  const employeeCount = employees.length;
  const presentCount = todayAttendance.filter(
    (att) => att.status === "PRESENT"
  ).length;
  const attendanceRate =
    employeeCount > 0 ? ((presentCount / employeeCount) * 100).toFixed(1) : 0;

  return (
    <div className="page">
     
      <h2 className="title">
        HR Dashboard <span className="live-indicator"></span>
      </h2>

      <div className="dashboard-center">
        <div className="dashboard-grid">
          <div className="card stat-card">
            <h3>Total Employees</h3>
            <p className="stat-number">{employeeCount}</p>
            <div className="mini-loader"></div>
          </div>

          <div className="card stat-card">
            <h3>Present Today</h3>
            <p className="stat-number">{presentCount}</p>
            <div className="mini-loader"></div>
          </div>

          <div className="card stat-card">
            <h3>Attendance Rate</h3>
            <p className="stat-number">{attendanceRate}%</p>
            <div className="mini-loader"></div>
          </div>
        </div>
      </div>
    </div>
  );
}