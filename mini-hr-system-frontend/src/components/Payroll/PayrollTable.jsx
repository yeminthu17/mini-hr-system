export default function PayrollTable({ payrolls, onDelete }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Employee</th>
          <th>Month</th>
          <th>Year</th>
          <th>Total Salary</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {payrolls.map((p) => (
          <tr key={p.id}>
            <td>{p.employee?.name}</td>
            <td>{p.month}</td>
            <td>{p.year}</td>
            <td>{p.totalSalary}</td>
            <td>
              <button
                className="delete-btn"
                onClick={() => onDelete(p.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
