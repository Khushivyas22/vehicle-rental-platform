package com.example.demo.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.client.CustomerClient;
import com.example.demo.client.TripClient;
import com.example.demo.client.BookingClient;

import com.example.demo.model.Feedback;
import com.example.demo.service.FeedbackService;

@RestController
@RequestMapping("/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;
    private final CustomerClient customerClient;
    private final TripClient tripClient;
    private final BookingClient bookingClient;

    public FeedbackController(FeedbackService feedbackService,
            CustomerClient customerClient,
            TripClient tripClient,
            BookingClient bookingClient) {

        super();
        this.feedbackService = feedbackService;
        this.customerClient = customerClient;
        this.tripClient = tripClient;
        this.bookingClient = bookingClient;
    }


    @PostMapping
    public ResponseEntity<Feedback> createFeedback(

            @RequestParam("customerId") int customerId,
            @RequestParam("tripId") int tripId,
            @RequestParam("bookingId") int bookingId,
            @RequestParam("ratingScore") String ratingScore,
            @RequestParam("comments") String comments) {

        try {
            customerClient.getCustomerById(customerId);
        }
        catch (Exception e) {
            return ResponseEntity.notFound().build();
        }

        try {
            tripClient.getTripById(tripId);
        }
        catch (Exception e) {
        	 return ResponseEntity.notFound().build();
        }

        try {
            bookingClient.getBookingById(bookingId);
        }
        catch (Exception e) {
        	 return ResponseEntity.notFound().build();
        }

        Feedback feedback = new Feedback();

        feedback.setCustomerId(customerId);
        feedback.setTripId(tripId);
        feedback.setBookingId(bookingId);
        feedback.setRatingScore(ratingScore);
        feedback.setComments(comments);
        feedback.setFeedbackDate(LocalDate.now());

        Feedback savedFeedback = feedbackService.createFeedback(feedback);

        return ResponseEntity.ok(savedFeedback);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Feedback> getFeedbackById(@PathVariable("id") int id) 
    {

        Feedback feedback = feedbackService.getFeedbackById(id);

        if (feedback == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(feedback);
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedbacks()
    {

        List<Feedback> feedbacks = feedbackService.getAllFeedbacks();

        if (feedbacks == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(feedbacks);
    }

    // PUT
    @PutMapping("/{id}")
    public ResponseEntity<Feedback> updateFeedback( @PathVariable("id") int id,
            @RequestBody Feedback feedback) {

        try {
            customerClient.getCustomerById(feedback.getCustomerId());
        }
        catch (Exception e) {
            return ResponseEntity.notFound().build();
        }

        try {
            tripClient.getTripById(feedback.getTripId());
        }
        catch (Exception e) {
            return ResponseEntity.notFound().build();
        }

        try {
            bookingClient.getBookingById(feedback.getBookingId());
        }
        catch (Exception e) {
            return ResponseEntity.notFound().build();
        }

        feedback.setId(id);
        feedback.setFeedbackDate(LocalDate.now());

        Feedback feed = feedbackService.updateFeedback(feedback);

        if (feed == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(feed);
    }
  
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFeedbackById(@PathVariable("id") int id)
    {

        int status = feedbackService.deleteFeedbackById(id);

        if (status == 0) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}