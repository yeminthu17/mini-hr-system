package com.jdc.minihrsystembackend.service;

import com.jdc.minihrsystembackend.entity.Attendance;
import com.jdc.minihrsystembackend.entity.Employee;
import com.jdc.minihrsystembackend.repository.AttendanceRepository;
import com.jdc.minihrsystembackend.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    // ✅ Manual constructor (Spring will use this)
    public AttendanceService(AttendanceRepository attendanceRepository,
                             EmployeeRepository employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    public Attendance markAttendance(Long employeeId, LocalDate date, Attendance.Status status) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setDate(date);
        attendance.setStatus(status);

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getEmployeeAttendance(Long employeeId, LocalDate start, LocalDate end) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        return attendanceRepository.findByEmployeeAndDateBetween(employee, start, end);
    }
    public List<Attendance> findByDate(LocalDate date) {
        return attendanceRepository.findByDate(date);
    }

}
