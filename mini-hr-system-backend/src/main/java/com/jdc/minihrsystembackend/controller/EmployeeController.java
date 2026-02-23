package com.jdc.minihrsystembackend.controller;

import com.jdc.minihrsystembackend.entity.Employee;
import com.jdc.minihrsystembackend.service.EmployeeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/employees")
public class EmployeeController {

    private final EmployeeService service;

    // ✅ Manual constructor (Spring injects this)
    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    // Create employee
    @PostMapping
    public Employee create(@RequestBody Employee employee) {
        return service.create(employee);
    }

    // Get all employees
    @GetMapping
    public List<Employee> findAll() {
        return service.findAll();
    }

    // Get employee by id
    @GetMapping("/{id}")
    public Employee findById(@PathVariable Long id) {
        return service.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    // Update employee
    @PutMapping("/{id}")
    public Employee update(@PathVariable Long id,
                           @RequestBody Employee employee) {
        return service.update(id, employee);
    }

    // Soft delete (deactivate)
    @PutMapping("/{id}/deactivate")
    public void deactivate(@PathVariable Long id) {
        service.deactivate(id);
    }

    // Hard delete (optional)
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
