package com.jdc.minihrsystembackend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "payrolls",
        uniqueConstraints = @UniqueConstraint(columnNames = {"employee_id", "year", "month"}))
public class Payroll {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @ManyToOne
        @JoinColumn(name = "employee_id", nullable = false)
        private Employee employee;

        @Column(nullable = false)
        private int year;

        @Column(nullable = false)
        private int month;

        @Column(nullable = false)
        private int presentDays;

        @Column(nullable = false)
        private double dailyRate;

        @Column(nullable = false)
        private double totalSalary;

        @Column(nullable = false)
        private LocalDate generatedAt;

        public Payroll() {
        }

        // ---- getters ----
        public Long getId() {
                return id;
        }

        public Employee getEmployee() {
                return employee;
        }

        public int getYear() {
                return year;
        }

        public int getMonth() {
                return month;
        }

        public int getPresentDays() {
                return presentDays;
        }

        public double getDailyRate() {
                return dailyRate;
        }

        public double getTotalSalary() {
                return totalSalary;
        }

        public LocalDate getGeneratedAt() {
                return generatedAt;
        }

        // ---- setters ----
        public void setEmployee(Employee employee) {
                this.employee = employee;
        }

        public void setYear(int year) {
                this.year = year;
        }

        public void setMonth(int month) {
                this.month = month;
        }

        public void setPresentDays(int presentDays) {
                this.presentDays = presentDays;
        }

        public void setDailyRate(double dailyRate) {
                this.dailyRate = dailyRate;
        }

        public void setTotalSalary(double totalSalary) {
                this.totalSalary = totalSalary;
        }

        public void setGeneratedAt(LocalDate generatedAt) {
                this.generatedAt = generatedAt;
        }
}
