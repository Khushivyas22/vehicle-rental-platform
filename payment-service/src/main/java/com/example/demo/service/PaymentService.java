package com.example.demo.service;

import java.util.List;

import com.example.demo.model.Payment;

public interface PaymentService {

	public Payment createPayment(Payment payment);
	public Payment getPaymentById(int  id);
	public List<Payment> getAllPayments();
	public Payment updatePayment(Payment payment);
	public int deletePaymentById(int id);
	
}
