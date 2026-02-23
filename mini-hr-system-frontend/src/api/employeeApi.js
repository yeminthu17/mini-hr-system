const BASE_URL = "http://localhost:8080";

// Basic auth: admin:admin
const AUTH_HEADER = "Basic YWRtaW46YWRtaW4=";

export async function fetchEmployees() {
  const response = await fetch(`${BASE_URL}/employees`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": AUTH_HEADER
    }
  });

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

export async function createEmployee(employee) {
  const response = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": AUTH_HEADER
    },
    body: JSON.stringify(employee)
  });

  if (!response.ok) {
    throw new Error("Failed to create employee");
  }

  return response.json();
}

export async function deleteEmployee(id) {
  const response = await fetch(`${BASE_URL}/employees/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": AUTH_HEADER
    }
  });

  if (!response.ok) {
    throw new Error("Failed to delete employee");
  }
}
export async function updateEmployee(employee) {
  await fetch(`http://localhost:8080/employees/${employee.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee)
  });
}
