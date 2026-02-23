const BASE_URL = "http://localhost:8080/hr/attendance";

// MARK attendance
export async function markAttendance(employeeId, date, status) {
  const res = await fetch(
    `${BASE_URL}/mark?employeeId=${employeeId}&date=${date}&status=${status}`,
    {
      method: "POST",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to mark attendance");
  }

  return res.json();
}

// FETCH attendance list
export async function fetchAttendance(employeeId, from, to) {
  const res = await fetch(
    `${BASE_URL}/employee/${employeeId}?startDate=${from}&endDate=${to}`

  );

  if (!res.ok) {
    throw new Error("Failed to fetch attendance");
  }

  return res.json();
}
export const fetchAllAttendance = async () => {
  const response = await fetch("http://localhost:8080/hr/attendance");
  if (!response.ok) throw new Error("Failed to fetch attendance");
  return response.json();
};

export const fetchTodayAttendance = async () => {
  const response = await fetch("http://localhost:8080/hr/attendance/today");
  if (!response.ok) throw new Error("Failed to fetch today's attendance");
  return response.json();
};

