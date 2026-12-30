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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.client.DriverClient;
import com.example.demo.client.VehicleClient;
import com.example.demo.model.Trip;
import com.example.demo.service.TripService;

@RestController
@RequestMapping("/trip")
public class TripController {

	private final TripService tripService;
	private final VehicleClient vehicleClient;
	private final DriverClient driverClient;
	public TripController(TripService tripService, VehicleClient vehicleClient, DriverClient driverClient) {
		super();
		this.tripService = tripService;
		this.vehicleClient = vehicleClient;
		this.driverClient = driverClient;
	}
	
	

	@PostMapping
	public ResponseEntity<Trip> createTrip(

	        @RequestParam("title") String title,
	        @RequestParam("routeDetails") String routeDetails,
	        @RequestParam("vehicleId") int vehicleId,
	        @RequestParam("driverId") int driverId,
	        @RequestParam("dueDate") String dueDate) {

	    try {
	        vehicleClient.getVehicleById(vehicleId);
	    }
	    catch (Exception e) {
	        return ResponseEntity.notFound().build();
	    }

	    try {
	        driverClient.getDriverById(driverId);
	    }
	    catch (Exception e) {
	        return ResponseEntity.notFound().build();
	    }

	    Trip trip = new Trip();

	    trip.setTitle(title);
	    trip.setRouteDetails(routeDetails);
	    trip.setVehicleId(vehicleId);
	    trip.setDriverId(driverId);
	    trip.setDueDate(dueDate);

	    Trip savedTrip = tripService.createTrip(trip);

	    return new ResponseEntity(savedTrip,HttpStatus.CREATED);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Trip> getTripById(@PathVariable("id") int id) 
	{

	    Trip trip = tripService.getTripById(id);

	    if (trip == null) 
	    {
	        return ResponseEntity.notFound().build();
	    }

	    return ResponseEntity.ok(trip);
	}
	
	@GetMapping
	public ResponseEntity<List<Trip>> getAllTrip() 
	{

	    List<Trip> trips = tripService.getAllTrips();

	    if (trips == null) {
	        return ResponseEntity.notFound().build();
	    }

	    return ResponseEntity.ok(trips);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Trip> updateTrip( @PathVariable("id") int id, @RequestBody Trip trip) 
	{

	    try 
	    {
	        vehicleClient.getVehicleById(trip.getVehicleId());
	    }
	    catch (Exception e) 
	    {
	        return ResponseEntity.notFound().build();
	    }

	    try 
	    {
	        driverClient.getDriverById(trip.getDriverId());
	    }
	    catch (Exception e)
	    {
	        return ResponseEntity.notFound().build();
	    }

	    trip.setId(id);

	    Trip t = tripService.updateTrip(trip);

	    if (t == null) {
	        return ResponseEntity.notFound().build();
	    }

	    return ResponseEntity.ok(t);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteTripById( @PathVariable("id") int id) {

	    int status = tripService.deleteTripById(id);

	    if (status == 0) {
	        return ResponseEntity.notFound().build();
	    }

	    return ResponseEntity.noContent().build();
	}
	
}
