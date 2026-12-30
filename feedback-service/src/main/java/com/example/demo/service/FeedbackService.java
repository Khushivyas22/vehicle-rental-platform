package com.example.demo.service;

import java.util.List;

import com.example.demo.model.Feedback;

public interface FeedbackService {

	public Feedback createFeedback(Feedback feedback);
	public Feedback getFeedbackById(int id);
	public List<Feedback> getAllFeedbacks();
	public Feedback updateFeedback(Feedback feedback);
	public int deleteFeedbackById(int id);
}
