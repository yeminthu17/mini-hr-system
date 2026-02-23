import { useEffect, useState } from "react";
import {
  fetchEmployees,
  createEmployee,
  deleteEmployee,
  updateEmployee
} from "../api/employeeApi";

import EmployeeTable from "../components/Employee/EmployeeTable";
import EmployeeForm from "../components/Employee/EmployeeForm";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const data = await fetchEmployees();
    setEmployees(data);
  };

  const handleSave = async (employee) => {
    if (employee.id) {
      await updateEmployee(employee);
    } else {
      await createEmployee(employee);
    }

    setEditingEmployee(null);
    loadEmployees();
  };

 
  const handleEdit = (employee) => {
  setEditingEmployee(employee); // we’ll reuse form
};

const handleDelete = async (id) => {
  if (!window.confirm("Delete this employee?")) return;

  await deleteEmployee(id);
  loadEmployees();
};


  return (
    <div className="page">
  <h1 className="title">Mini-HR-Manangment</h1>

  <section className="card">
    
    <EmployeeForm
        onSubmit={handleSave}
        editingEmployee={editingEmployee}
        onCancel={() => setEditingEmployee(null)}
      />
  </section>

  <section className="card">
    <EmployeeTable
    employees={employees}
    onEdit={handleEdit}
    onDelete={handleDelete}
    />

  </section>
</div>


  
  );
}
