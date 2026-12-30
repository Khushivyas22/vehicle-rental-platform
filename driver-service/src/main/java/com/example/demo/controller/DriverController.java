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

import com.example.demo.model.Driver;
import com.example.demo.service.DriverService;

@RestController
@RequestMapping("/driver")
public class DriverController {

	private final DriverService driverService;

	public DriverController(DriverService driverService) {
		super();
		this.driverService = driverService;
	}
	
	@PostMapping
     public ResponseEntity<Driver> addDriver(@RequestBody Driver driver)
     {
    	 Driver driver1=driverService.addDriver(driver);
    	 return new ResponseEntity(driver1,HttpStatus.CREATED);
     }
	 @GetMapping("/{id}")
	public ResponseEntity<Driver> getDriverById(@PathVariable("id") int id)
	{
		 Driver driver=driverService.getDriverById(id);
		 if(driver==null)
		 {
			 return ResponseEntity.notFound().build();
		 }
		return ResponseEntity.ok(driver);
	}
	 @GetMapping
		public ResponseEntity<List<Driver>> getAllDriver()
		{
			 List<Driver> driver=driverService.getAllDrivers();
			 if(driver==null)
			 {
				 return ResponseEntity.notFound().build();
			 }
			return ResponseEntity.ok(driver);
		}
	 @PutMapping("/{id}")
	 public ResponseEntity<Driver> updateDriver(@PathVariable("id") int id,@RequestBody Driver driver)
	 {
		 driver.setId(id);
		 Driver driver1=driverService.updateDriver(driver);
		 if(driver1==null)
		 {
			 return ResponseEntity.notFound().build();
		 }
		 return ResponseEntity.ok(driver1);
	 }
	 
	 @DeleteMapping("/{id}")
	 public ResponseEntity<Void> deleteDriverById(@PathVariable("id") int id)
	 {
		 int status=driverService.deleteDriverById(id);
		 if(status==0)
		 {
			 return ResponseEntity.notFound().build();
		 }
		 return ResponseEntity.noContent().build();
	 }
	 
}
