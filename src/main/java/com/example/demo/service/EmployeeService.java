package com.example.demo.service;

import com.example.demo.mapper.EmployeeMapper;
import com.example.demo.model.Employee;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeMapper mapper;

    public EmployeeService(EmployeeMapper mapper) {
        this.mapper = mapper;
    }

    public List<Employee> getAllEmployees() {
        return mapper.findAll();
    }

    public void addEmployee(Employee emp) {
        mapper.insert(emp);
    }
}
