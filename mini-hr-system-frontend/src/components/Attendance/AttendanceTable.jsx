export default function AttendanceTable({ records }) {
  if (!records.length) {
    return <p>No attendance records found.</p>;
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Status</th>
          <th>Employee ID</th>
        </tr>
      </thead>
      <tbody>
        {records.map(rec => (
          <tr key={rec.id}>
            <td>{rec.id}</td>
            <td>{rec.date}</td>
            <td>{rec.status}</td>
            <td>{rec.employee?.id || rec.employeeId}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
