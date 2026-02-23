package com.jdc.minihrsystembackend.controller;

import com.jdc.minihrsystembackend.entity.Payroll;
import com.jdc.minihrsystembackend.service.PayrollService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/hr/payroll")
public class PayrollController {
    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @PostMapping("/generate")
    public Payroll generate(
            @RequestParam Long employeeId,
            @RequestParam int year,
            @RequestParam int month) {

        return payrollService.generate(employeeId, year, month);
    }

    @GetMapping
    public List<Payroll> list() {
        return payrollService.findAll();
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        payrollService.deleteById(id);
    }
}
