import { useState } from "react";

export default function PayrollForm({ employees, onGenerate }) {
  const [employeeId, setEmployeeId] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);

  function handleSubmit(e) {
    e.preventDefault();
    onGenerate(employeeId, year, month);
  }

  return (
    <form className="card payroll-form" onSubmit={handleSubmit}>
      <h3>Generate Payroll</h3>

      <select
        value={employeeId}
        onChange={e => setEmployeeId(e.target.value)}
        required
      >
        <option value="">Select Employee</option>
        {employees.map(e => (
          <option key={e.id} value={e.id}>
            {e.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={e => setYear(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Month (1-12)"
        value={month}
        onChange={e => setMonth(e.target.value)}
        min="1"
        max="12"
        required
      />

      <button className="btn btn-edit">Generate</button>
    </form>
  );
}
