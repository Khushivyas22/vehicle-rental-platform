package com.example.demo.service;

import java.util.List;

import com.example.demo.model.Customer;

public interface CustomerService {

	public Customer addCustomer(Customer  customer);
	public Customer findByIdCustomer(int id);
	public List<Customer> findAllCustomer();
	public Customer updateCustomer(Customer customer);
	public int deleteCustomerById(int id);
	
}
