package com.jdc.minihrsystembackend.controller;

import com.jdc.minihrsystembackend.entity.Attendance;
import com.jdc.minihrsystembackend.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/hr/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PreAuthorize("hasRole('HR')")
    @PostMapping("/mark")
    public Attendance markAttendance(@RequestParam Long employeeId,
                                     @RequestParam String date,
                                     @RequestParam Attendance.Status status) {

        return attendanceService.markAttendance(employeeId, LocalDate.parse(date), status);
    }

    @PreAuthorize("hasRole('HR')")
    @GetMapping("/employee/{employeeId}")
    public List<Attendance> getAttendance(@PathVariable Long employeeId,
                                          @RequestParam String startDate,
                                          @RequestParam String endDate) {

        return attendanceService.getEmployeeAttendance(employeeId,
                LocalDate.parse(startDate),
                LocalDate.parse(endDate));
    }
    @GetMapping("/today")
    public List<Attendance> getTodayAttendance() {
        LocalDate today = LocalDate.now();
        return attendanceService.findByDate(today);
    }
}
