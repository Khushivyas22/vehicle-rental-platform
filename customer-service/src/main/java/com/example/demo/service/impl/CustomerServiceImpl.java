package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.CustomerRepository;
import com.example.demo.model.Customer;
import com.example.demo.service.CustomerService;

@Service
public class CustomerServiceImpl implements CustomerService {

	
	private final CustomerRepository customerRepository;
	
	public CustomerServiceImpl(CustomerRepository customerRepository) {
		super();
		this.customerRepository = customerRepository;
	}

	@Override
	public Customer addCustomer(Customer customer) {
		Customer customer1=customerRepository.save(customer);
		if(customer1==null)
		{
			throw new RuntimeException("customer not added");
		}
		return customer1;
	}

	@Override
	public Customer findByIdCustomer(int id) {
		// TODO Auto-generated method stub
		return customerRepository.findById(id).orElse(null);
	}

	@Override
	public List<Customer> findAllCustomer() {
		// TODO Auto-generated method stub
		return customerRepository.findAll();
	}

	@Override
	public Customer updateCustomer(Customer customer) {
		if(customerRepository.existsById(customer.getId()))
		{
			return customerRepository.save(customer);
		}
		return null;
	}

	@Override
	public int deleteCustomerById(int id) {
		if(customerRepository.existsById(id))
		{
			customerRepository.deleteById(id);
			return 1;
		}
		return 0;
	}

}
