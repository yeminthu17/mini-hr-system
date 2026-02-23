package com.jdc.minihrsystembackend.repository;

import com.jdc.minihrsystembackend.entity.Attendance;
import com.jdc.minihrsystembackend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    @Query("""
    SELECT COUNT(a)
    FROM Attendance a
    WHERE a.employee.id = :employeeId
      AND a.status = 'PRESENT'
      AND YEAR(a.date) = :year
      AND MONTH(a.date) = :month
    """)
    int countPresentDays(Long employeeId, int year, int month);

    List<Attendance> findByEmployeeAndDateBetween(Employee employee, LocalDate start, LocalDate end);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.employee.id = :employeeId AND a.status = 'PRESENT' AND MONTH(a.date) = :month AND YEAR(a.date) = :year")
    int countPresent(Long employeeId, int month, int year);

    List<Attendance> findByDate(LocalDate date);
}
