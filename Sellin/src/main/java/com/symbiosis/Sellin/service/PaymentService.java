package com.symbiosis.Sellin.service;

import java.util.List;

import com.symbiosis.Sellin.model.Payment;

import jakarta.validation.Valid;



public interface PaymentService {


	Payment insert(@Valid Payment e);

	void delete(int pid);

	Payment update(int pid, @Valid Payment pmp);

	List<Payment> getAll();

	List<Payment> findAllByEmailid(String emailid);

	List<Payment> findByEmailidAndPassword(String emailid, String password);


	Payment search(int pid);


}
