package com.example.demo.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.dao.PaymentRepository;
import com.example.demo.model.Payment;
import com.example.demo.service.PaymentService;

@Service
public class PaymentServiceImpl implements PaymentService {

	private final PaymentRepository paymentRepository;
	
	public PaymentServiceImpl(PaymentRepository paymentRepository) {
		super();
		this.paymentRepository = paymentRepository;
	}

	@Override
	public Payment createPayment(Payment payment) {
		Payment payment1=paymentRepository.save(payment);
		if(payment1==null)
		{
			throw new RuntimeException("payment failure");
		}
		return payment1;
	}

	@Override
	public Payment getPaymentById(int id) {
		// TODO Auto-generated method stub
		return paymentRepository.findById(id).orElse(null);
	}

	@Override
	public List<Payment> getAllPayments() {
		// TODO Auto-generated method stub
		return paymentRepository.findAll();
	}

	@Override
	public Payment updatePayment(Payment payment) {
	    if(paymentRepository.existsById(payment.getId()))
	    {
	    	return paymentRepository.save(payment);
	    }
		return null;
	}

	@Override
	public int deletePaymentById(int id) {
		if(paymentRepository.existsById(id))
		{
			paymentRepository.deleteById(id);
			return 1;
		}
		return 0;
	}

}
