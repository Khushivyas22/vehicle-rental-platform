package com.example.demo.service;

import java.util.List;

import com.example.demo.model.Vehicle;

public interface VehicleService {

	public Vehicle addVehicle(Vehicle vehicle);
	public Vehicle getVehicleById(int id);
	public List<Vehicle> getAllVehicles();
	public Vehicle updateVehicle(Vehicle vehicle);
	public int deleteVehicleById(int id);
}
