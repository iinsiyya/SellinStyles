package com.symbiosis.Sellin.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.symbiosis.Sellin.exception.ResourceNotFoundException;
import com.symbiosis.Sellin.model.Adminlogin;
import com.symbiosis.Sellin.model.Payment;
import com.symbiosis.Sellin.repository.AdminloginRepository;
@Service
public class AdminloginServiceImpl implements AdminloginService{
	@Autowired
	@Qualifier("admRepo")
	private AdminloginRepository admRepo;
	@Override
	public Adminlogin insert(Adminlogin r) {
		// TODO Auto-generated method stub
		return admRepo.save(r);
	}

	@Override
	public void delete(int aid) {
		Adminlogin re=admRepo.findById(aid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+aid));
		admRepo.deleteById(aid);		
	}

	@Override
	public Adminlogin search(int aid) {
		Adminlogin re=admRepo.findById(aid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+aid));
		return re;
	}

	@Override
	public Adminlogin update(int aid, Adminlogin r) {
		Adminlogin re=admRepo.findById(aid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+aid));
        re.setAemailid(r.getAemailid());
        re.setPassword(r.getPassword());
        return admRepo.save(re);
	}

	@Override
	public List<Adminlogin> getAll() {
		return admRepo.findAll();
		
	}

	@Override
	public List<Adminlogin> login(String aemailid, String password) {
		// TODO Auto-generated method stub
		return admRepo.findAllByAemailidAndPassword(aemailid, password);
	}

}