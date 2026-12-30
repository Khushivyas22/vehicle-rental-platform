package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.DriverRepository;
import com.example.demo.model.Driver;
import com.example.demo.service.DriverService;
@Service
public class DriverServiceImpl implements DriverService {

	private final DriverRepository driverRepository;
	
	public DriverServiceImpl(DriverRepository driverRepository) {
		super();
		this.driverRepository = driverRepository;
	}

	@Override
	public Driver addDriver(Driver driver) {
		Driver driver1=driverRepository.save(driver);
		if(driver1==null)
		{
			throw new RuntimeException("driver not added");
		}
		return driver1;
	}

	@Override
	public Driver getDriverById(int id) {
		// TODO Auto-generated method stub
		return driverRepository.findById(id).orElse(null);
	}

	@Override
	public List<Driver> getAllDrivers() {
		// TODO Auto-generated method stub
		return driverRepository.findAll();
	}

	@Override
	public Driver updateDriver(Driver driver) {
		if(driverRepository.existsById(driver.getId()))
		{
			return driverRepository.save(driver);
		}
		return null;
	}

	@Override
	public int deleteDriverById(int id) {
	if(driverRepository.existsById(id))
	{
		driverRepository.deleteById(id);
		return 1;
	}
		return 0;
	}

}
