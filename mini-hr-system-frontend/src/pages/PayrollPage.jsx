import { useEffect, useState } from "react";
import { fetchEmployees } from "../api/employeeApi";
import { generatePayroll, fetchPayrolls } from "../api/payrollApi";
import PayrollForm from "../components/Payroll/PayrollForm";
import PayrollTable from "../components/Payroll/PayrollTable";
import { deletePayroll } from "../api/payrollApi";


export default function PayrollPage() {
  const [employees, setEmployees] = useState([]);
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const empData = await fetchEmployees();
        const payrollData = await fetchPayrolls();

        if (!ignore) {
          setEmployees(empData);
          setPayrolls(payrollData);
        }
      } catch (err) {
        console.error("Failed to load payroll data", err);
      }
    }

    loadData();

    return () => {
      ignore = true; // prevents double-set in StrictMode
    };
  }, []);

  async function handleGenerate(empId, year, month) {
    try {
      await generatePayroll(empId, year, month);
      alert("Payroll generated");

      const updated = await fetchPayrolls();
      setPayrolls(updated);
    } catch {
      alert("Payroll generation failed");
    }
  }
const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this payroll?");

  if (!confirmDelete) return;

  try {
    await deletePayroll(id);

    // remove deleted item from state
    setPayrolls(payrolls.filter((p) => p.id !== id));

  } catch (error) {
    console.error("Delete failed", error);
    alert("Failed to delete payroll.");
  }
};

  return (
    <div className="page">
      <h2 className="title">Payroll</h2>

      <PayrollForm
        employees={employees}
        onGenerate={handleGenerate}
      />

      <PayrollTable 
  payrolls={payrolls}
  onDelete={handleDelete}
/>

    </div>
  );
}
