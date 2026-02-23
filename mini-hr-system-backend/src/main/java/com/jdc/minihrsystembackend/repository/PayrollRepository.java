package com.jdc.minihrsystembackend.repository;

import com.jdc.minihrsystembackend.entity.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {
    boolean existsByEmployeeIdAndYearAndMonth(Long employeeId, int year, int month);
}

