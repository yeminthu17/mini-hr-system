const BASE_URL = "http://localhost:8080/hr/payroll";

export async function generatePayroll(employeeId, year, month) {
  const res = await fetch(
    `${BASE_URL}/generate?employeeId=${employeeId}&year=${year}&month=${month}`,
    {method: "POST" }
  );

  if (!res.ok) {
    throw new Error("Payroll generation failed");
  }

  return res.json();
}

export async function fetchPayrolls() {
  const res = await fetch(BASE_URL);
  return res.json();
}
export const deletePayroll = async (id) => {
  const response = await fetch(`http://localhost:8080/hr/payroll/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete payroll");
  }
};

