package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.FeedbackRepository;
import com.example.demo.model.Feedback;
import com.example.demo.service.FeedbackService;
@Service
public class FeedbackServiceImpl implements FeedbackService {

	private final FeedbackRepository feedbackRepository;
	
	public FeedbackServiceImpl(FeedbackRepository feedbackRepository) {
		super();
		this.feedbackRepository = feedbackRepository;
	}

	@Override
	 public Feedback createFeedback(Feedback feedback) {

        Feedback feed = feedbackRepository.save(feedback);

        if (feed == null) 
        {
            throw new RuntimeException("feedback not created");
        }

        return feed;
    }

    @Override
    public Feedback getFeedbackById(int id) 
    {
        return feedbackRepository.findById(id).orElse(null);
    }

    @Override
    public List<Feedback> getAllFeedbacks()
    {
        return feedbackRepository.findAll();
    }

    @Override
    public Feedback updateFeedback(Feedback feedback) {

        if (feedbackRepository.existsById(feedback.getId())) 
        {
            return feedbackRepository.save(feedback);
        }

        return null;
    }

    @Override
    public int deleteFeedbackById(int id) {

        if (feedbackRepository.existsById(id)) 
        {
        	feedbackRepository.deleteById(id);
            return 1;
        }

        return 0;
    }
}
