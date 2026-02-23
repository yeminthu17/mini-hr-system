import { useEffect, useState } from "react";

export default function EmployeeForm({ onSubmit, editingEmployee, onCancel }) {
  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    baseSalary: "",
    position: ""
  });

  useEffect(() => {
    if (editingEmployee) {
      setForm(editingEmployee);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    resetForm();
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      email: "",
      baseSalary: "",
      position: ""
    });
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>

      <h3>{editingEmployee ? "Edit Employee" : "Add Employee"}</h3>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="baseSalary" placeholder="Salary" value={form.baseSalary} onChange={handleChange} />
      <input name="position" placeholder="Position" value={form.position} onChange={handleChange} />

      <button type="submit">
        {editingEmployee ? "Update" : "Create"}
      </button>

      {editingEmployee && (
        <button type="button" onClick={() => {
          resetForm();
          onCancel();
        }}>
          Cancel
        </button>
      )}
    </form>
  );
}
