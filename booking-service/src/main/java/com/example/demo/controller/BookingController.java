package com.example.demo.controller;

import java.time.LocalDate;
import java.util.List;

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

import com.example.demo.client.CustomerClient;
import com.example.demo.client.VehicleClient;
import com.example.demo.dto.CustomerDto;
import com.example.demo.dto.VehicleDto;
import com.example.demo.model.Booking;
import com.example.demo.service.BookingService;


@RestController
@RequestMapping("/booking")
public class BookingController {

	private final BookingService bookingService;
	private final CustomerClient customerClient;
	private final VehicleClient vehicleClient;
     
	
	public BookingController(BookingService bookingService, CustomerClient customerClient,
			VehicleClient vehicleClient) {
		super();
		this.bookingService = bookingService;
		this.customerClient = customerClient;
		this.vehicleClient = vehicleClient;
	}

	@PostMapping
	public ResponseEntity<Booking> createBooking(

	        @RequestParam("customerId") int customerId,
	        @RequestParam("vehicleId") int vehicleId,
	        @RequestParam("durationDays") int durationDays,
	        @RequestParam("status") String status)
	{

	    CustomerDto customerDto;

	    try {
	        customerDto = customerClient.getCustomerById(customerId);
	    }
	    catch (Exception e) {
	        return ResponseEntity.notFound().build();
	    }

	    VehicleDto vehicleDto;

	    try {
	        vehicleDto = vehicleClient.getVehicleById(vehicleId);
	    }
	    catch (Exception e) {
	        return ResponseEntity.status(404).build();
	    }

	    Booking book = new Booking();

	    book.setCustomerId(customerId);
	    book.setVehicleId(vehicleId);
	    book.setBookingDate(LocalDate.now());
	    book.setDurationDays(durationDays);
	    book.setStatus(status);

	    Booking savedBooking = bookingService.createBooking(book);

	    return ResponseEntity.ok(savedBooking);
	}
	@GetMapping("/{id}")
	public ResponseEntity<Booking> getBookingById(@PathVariable("id") int id)
	{
		Booking book=bookingService.getBookingById(id);
		if(book==null)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(book);
	}
	
	@GetMapping
	public ResponseEntity<List<Booking>> getAllBooking()
	{
		List<Booking> bookings=bookingService.getAllBooking();
		if(bookings==null)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(bookings);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Booking> updateBooking(
	        @PathVariable("id") int id,
	        @RequestBody Booking booking) {

	   

	    try {
	        customerClient.getCustomerById(booking.getCustomerId());
	    }
	    catch (Exception e) {
	        return ResponseEntity.notFound().build();
	    }

	    try {
	        vehicleClient.getVehicleById(booking.getVehicleId());
	    }
	    catch (Exception e) {
	        return ResponseEntity.notFound().build();
	    }

	    booking.setId(id);
	    booking.setBookingDate(LocalDate.now());

	    Booking book = bookingService.updateBooking(booking);

	    return ResponseEntity.ok(book);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteBookingById(@PathVariable("id") int id)
	{
		int status=bookingService.deleteBookingById(id);
		if(status==0)
		{
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.noContent().build();
	}
	
}
