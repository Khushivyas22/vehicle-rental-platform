package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.VehicleRepository;
import com.example.demo.model.Vehicle;
import com.example.demo.service.VehicleService;
@Service
public class VehicleServiceImpl implements VehicleService {

	private final VehicleRepository vehicleRepository;
	
	public VehicleServiceImpl(VehicleRepository vehicleRepository) {
		super();
		this.vehicleRepository = vehicleRepository;
	}

	@Override
	public Vehicle addVehicle(Vehicle vehicle) {
		Vehicle vehicle1=vehicleRepository.save(vehicle);
		if(vehicle1==null)
		{
			throw new RuntimeException("customer not added");
		}
		return vehicle1;
	}

	@Override
	public Vehicle getVehicleById(int id) {
		// TODO Auto-generated method stub
		return vehicleRepository.findById(id).orElse(null);
	}

	@Override
	public List<Vehicle> getAllVehicles() {
		// TODO Auto-generated method stub
		return vehicleRepository.findAll();
	}

	@Override
	public Vehicle updateVehicle(Vehicle vehicle) {
		if(vehicleRepository.existsById(vehicle.getId()))
		{
			return vehicleRepository.save(vehicle);
		}
		return null;
	}

	@Override
	public int deleteVehicleById(int id) {
	if(vehicleRepository.existsById(id))
	{
		vehicleRepository.deleteById(id);
		return 1;
	}
		return 0;
	}

}
