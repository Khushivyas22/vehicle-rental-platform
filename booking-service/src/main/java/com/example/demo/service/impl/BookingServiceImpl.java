package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.BookingRepository;
import com.example.demo.model.Booking;
import com.example.demo.service.BookingService;
@Service
public class BookingServiceImpl implements BookingService {

	private final BookingRepository bookingRepository;
	
	public BookingServiceImpl(BookingRepository bookingRepository) {
		super();
		this.bookingRepository = bookingRepository;
	}

	@Override
	public Booking createBooking(Booking booking) {
		  Booking book=bookingRepository.save(booking);
		  if(book==null)
		  {
			  throw new RuntimeException("booking not created");
		  }
		return book;
	}

	@Override
	public Booking getBookingById(int id) {
		// TODO Auto-generated method stub
		return bookingRepository.findById(id).orElse(null);
	}

	@Override
	public List<Booking> getAllBooking() {
		// TODO Auto-generated method stub
		return bookingRepository.findAll();
	}

	@Override
	public Booking updateBooking(Booking booking) {
		if(bookingRepository.existsById(booking.getId()))
		{
			return bookingRepository.save(booking);
		}
		return null;
	}

	@Override
	public int deleteBookingById(int id) {
		if(bookingRepository.existsById(id))
		{
			bookingRepository.deleteById(id);
			return 1;
		}
		return 0;
	}

}
