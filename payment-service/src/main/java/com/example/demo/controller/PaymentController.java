package com.example.demo.controller;

import com.example.demo.dao.PaymentRepository;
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

import com.example.demo.client.BookingClient;
import com.example.demo.client.CustomerClient;
import com.example.demo.dto.BookingDto;
import com.example.demo.dto.CustomerDto;
import com.example.demo.model.Payment;
import com.example.demo.service.PaymentService;

@RestController
@RequestMapping("/payment")
public class PaymentController {

	private final PaymentRepository paymentRepository;
	private final PaymentService paymentService;
	private final CustomerClient customerClient;
	private final BookingClient bookingClient;
	public PaymentController(PaymentService paymentService, CustomerClient customerClient,
			BookingClient bookingClient, PaymentRepository paymentRepository) {
		super();
		this.paymentService = paymentService;
		this.customerClient = customerClient;
		this.bookingClient = bookingClient;
		this.paymentRepository = paymentRepository;
	}
	@PostMapping
	public ResponseEntity<Payment> createPayment(

	        @RequestParam("customerId") int customerId,
	        @RequestParam("bookingId") int bookingId,
	        @RequestParam("amount") String amount,
	        @RequestParam("status") String status) {

	    CustomerDto customerDto;

	    try {
	        customerDto = customerClient.getCustomerById(customerId);
	    } 
	    catch (Exception e) {
	        return ResponseEntity.status(404).build();
	    }

	    BookingDto bookingDto;

	    try {
	        bookingDto = bookingClient.getBookingById(bookingId);
	    } 
	    catch (Exception e) {
	        return ResponseEntity.status(404).build();
	    }

	    Payment payment = new Payment();

	    payment.setCustomerId(customerId);
	    payment.setBookingId(bookingId);
	    payment.setAmount(amount);
	    payment.setPaymentDate(LocalDate.now());
	    payment.setStatus(status);

	    Payment savedPayment = paymentService.createPayment(payment);

	    return ResponseEntity.ok(savedPayment);
	}

    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(@PathVariable("id") int id)
    {
    	Payment payment= paymentService.getPaymentById(id);
    	if(payment==null)
    	{
    		return ResponseEntity.notFound().build();
    	}
    	return ResponseEntity.ok(payment);
    }
    
    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments()
    {
    	List<Payment> payments= paymentService.getAllPayments();
    	if(payments==null)
    	{
    		return ResponseEntity.notFound().build();
    	}
    	return ResponseEntity.ok(payments);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable("id") int id,@RequestBody Payment payment)
    {


        try {
	        customerClient.getCustomerById(payment.getCustomerId());
	    }catch (Exception e) {
        	return ResponseEntity.notFound().build();
        }

       try {
            bookingClient.getBookingById(payment.getBookingId());
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }

       payment.setId(id);
       payment.setPaymentDate(LocalDate.now());
       Payment payment1=paymentService.updatePayment(payment);
       if(payment1==null)
       {
    	   return ResponseEntity.notFound().build();
       }
    	return ResponseEntity.ok(payment1);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaymentById(@PathVariable("id") int id)
    {
    	int status=paymentService.deletePaymentById(id);
    			if(status==0)
    			{
    				return ResponseEntity.notFound().build();
    			}
    	return ResponseEntity.noContent().build();
    }
    
}




