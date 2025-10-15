package com.symbiosis.Sellin.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;

import org.springframework.stereotype.Service;

import com.symbiosis.Sellin.exception.ResourceNotFoundException;
import com.symbiosis.Sellin.model.Cart;
import com.symbiosis.Sellin.model.Payment;
import com.symbiosis.Sellin.repository.PaymentRepository;

import jakarta.validation.Valid;
@Service
public class PaymentServiceImpl implements PaymentService{
	@Autowired
	@Qualifier("paymentRepo")
	private PaymentRepository paymentRepo;


	@Override
	public Payment insert(@Valid Payment e) {
		return paymentRepo.save(e);
	}

	@Override
	public void delete(int pid) {
		Payment po=paymentRepo.findById(pid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+pid));
		paymentRepo.deleteById(pid);	
	}

	@Override
	public Payment update(int pid, @Valid Payment pmp) {
		Payment po=paymentRepo.findById(pid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+pid));
		po.setEmailid(pmp.getEmailid());
		po.setPassword(pmp.getPassword());
		po.setDaddress(pmp.getDaddress());
		po.setPincode(pmp.getPincode());
		po.setAcontactNo(pmp.getAcontactNo());
		po.setPoption(pmp.getPoption());
        return paymentRepo.save(po);
	}


	@Override
	public List<Payment> getAll() {
		return paymentRepo.findAll();
	}


	@Override
	public List<Payment> findAllByEmailid(String emailid) {
		// TODO Auto-generated method stub
		return paymentRepo.findAllByEmailid(emailid);
	}


	@Override
	public List<Payment> findByEmailidAndPassword(String emailid, String password) {
		// TODO Auto-generated method stub
		return paymentRepo.findByEmailidAndPassword(emailid,password);
	}

	@Override
	public Payment search(int pid) {
		Payment pm=paymentRepo.findById(pid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+pid));
		return pm;
	}

	

	
	
}
