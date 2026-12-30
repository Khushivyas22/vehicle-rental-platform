package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.TripRepository;
import com.example.demo.model.Trip;
import com.example.demo.service.TripService;
@Service
public class TripServiceImpl implements TripService {

	 private final TripRepository tripRepository;
	 
	public TripServiceImpl(TripRepository tripRepository) {
		super();
		this.tripRepository = tripRepository;
	}

	@Override
	public Trip createTrip(Trip trip) {
		Trip trip1=tripRepository.save(trip);
		if(trip1==null)
		{
			throw new RuntimeException("trip not created");
		}
		return trip1;
	}

	@Override
	public Trip getTripById(int id) {
		// TODO Auto-generated method stub
		return tripRepository.findById(id).orElse(null);
	}

	@Override
	public List<Trip> getAllTrips() {
		// TODO Auto-generated method stub
		return tripRepository.findAll();
	}

	@Override
	public Trip updateTrip(Trip trip) {
		if(tripRepository.existsById(trip.getId()))
		{
			return tripRepository.save(trip);
		}
		return null;
	}

	@Override
	public int deleteTripById(int id) {
		if(tripRepository.existsById(id))
		{
			tripRepository.deleteById(id);
			return 1;
		}
		return 0;
	}

}
