package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Vehicle;
import com.example.demo.service.VehicleService;

@RestController
@RequestMapping("/vehicle")
public class VehicleController {

	private final VehicleService vehicleService;

	public VehicleController(VehicleService vehicleService) {
		super();
		this.vehicleService = vehicleService;
	}
	
	
	@PostMapping
	public ResponseEntity<Vehicle> addVehicle(@RequestBody Vehicle vehicle)
	{
		Vehicle vehicle2=vehicleService.addVehicle(vehicle);
		return new ResponseEntity(vehicle2,HttpStatus.CREATED);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Vehicle> getVehicleById(@PathVariable("id") int id)
	{
		Vehicle vehicle=vehicleService.getVehicleById(id);
		if(vehicle==null)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(vehicle);
	}
	
	@GetMapping
	public ResponseEntity<List<Vehicle>> getAllCustomer()
	{
		List<Vehicle> vehicles=vehicleService.getAllVehicles();
		if(vehicles==null)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(vehicles);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Vehicle> updateCustomer(@PathVariable("id") int id,@RequestBody Vehicle vehicle)
	{
		vehicle.setId(id);
		Vehicle vehicle2=vehicleService.updateVehicle(vehicle);
		if(vehicle2==null)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(vehicle2);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteCustomerById(@PathVariable("id") int id)
	{
		int status=vehicleService.deleteVehicleById(id);
		if(status==0)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.noContent().build();
	}
}
