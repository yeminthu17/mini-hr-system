package com.jdc.minihrsystembackend.service;

import com.jdc.minihrsystembackend.entity.Employee;
import com.jdc.minihrsystembackend.entity.Payroll;
import com.jdc.minihrsystembackend.repository.AttendanceRepository;
import com.jdc.minihrsystembackend.repository.EmployeeRepository;
import com.jdc.minihrsystembackend.repository.PayrollRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
    public class PayrollService {

        private final PayrollRepository payrollRepository;
        private final AttendanceRepository attendanceRepository;
        private final EmployeeRepository employeeRepository;

    public PayrollService(PayrollRepository payrollRepository, AttendanceRepository attendanceRepository, EmployeeRepository employeeRepository) {
        this.payrollRepository = payrollRepository;
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    public Payroll generate(Long employeeId, int year, int month) {

        // 🔥 Prevent duplicate payroll
        if (payrollRepository.existsByEmployeeIdAndYearAndMonth(employeeId, year, month)) {
            throw new IllegalStateException("Payroll already generated for this employee and month.");
        }

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));

        int presentDays = attendanceRepository
                .countPresentDays(employeeId, year, month);

        int workingDays = 30;
        double monthlySalary = employee.getBaseSalary();

        double dailyRate = monthlySalary / workingDays;
        double totalSalary = dailyRate * presentDays;

        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setYear(year);
        payroll.setMonth(month);
        payroll.setPresentDays(presentDays);
        payroll.setDailyRate(dailyRate);
        payroll.setTotalSalary(totalSalary);
        payroll.setGeneratedAt(LocalDate.now());

        return payrollRepository.save(payroll);
    }


    public List<Payroll> findAll() {
            return payrollRepository.findAll();
        }
    public void deleteById(Long id) {
        payrollRepository.deleteById(id);
    }

}


