package com.jdc.minihrsystembackend.service;

import com.jdc.minihrsystembackend.entity.Employee;
import com.jdc.minihrsystembackend.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    private final EmployeeRepository repository;

    // ✅ Manual constructor
    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public Employee create(Employee employee) {
        employee.setStatus(Employee.Status.ACTIVE);
        return repository.save(employee);
    }

    public Employee update(Long id, Employee updatedEmployee) {
        Employee employee = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        employee.setName(updatedEmployee.getName());
        employee.setEmail(updatedEmployee.getEmail());
        employee.setPosition(updatedEmployee.getPosition());
        employee.setBaseSalary(updatedEmployee.getBaseSalary());
        employee.setJoinDate(updatedEmployee.getJoinDate());

        return repository.save(employee);
    }

    public void deactivate(Long id) {
        Employee employee = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        employee.setStatus(Employee.Status.INACTIVE);
        repository.save(employee);
    }

    public List<Employee> findAllActive() {
        return repository.findByStatus(Employee.Status.ACTIVE);
    }

    public Optional<Employee> findById(Long id) {
        return repository.findById(id);
    }

    public List<Employee> findAll() {
        return repository.findAll();
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
