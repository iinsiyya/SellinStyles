package com.symbiosis.Sellin.service;

import java.util.List;
import java.util.Optional;
import java.util.function.Function;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.repository.query.FluentQuery.FetchableFluentQuery;
import org.springframework.stereotype.Service;

import com.symbiosis.Sellin.exception.ResourceNotFoundException;
import com.symbiosis.Sellin.model.Product;
import com.symbiosis.Sellin.model.Productorder;
import com.symbiosis.Sellin.model.Register;
import com.symbiosis.Sellin.repository.RegisterRepository;
@Service
public class RegisterServiceImpl implements RegisterService{
	@Autowired
	@Qualifier("regRepo")
	private RegisterRepository regRepo;
	@Override
	public Register insert(Register r) {
		
		return regRepo.save(r);
	}

	@Override
	public void delete(int id) {
		Register re=regRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+id));
		regRepo.deleteById(id);
		
	}

	@Override
	public Register search(int id) {
		Register re=regRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+id));
		return re;
	}

	@Override
	public Register update(int id, Register r) {
		Register re=regRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+id));
		re.setContactNo(r.getContactNo());
		re.setEmailid(r.getEmailid());
		re.setPassword(r.getPassword());
		re.setUsername(r.getUsername());
		re.setGender(r.getGender());
		re.setAddress(r.getAddress());
		return regRepo.save(re);
	}

	@Override
	public List<Register> getAll() {
		// TODO Auto-generated method stub
		return regRepo.findAll();
	}

	@Override
	public List<Register> login(String emailid, String password) {
		// TODO Auto-generated method stub
		return regRepo.findAllByEmailidAndPassword(emailid, password);
	}

	@Override
	public Register searchByEmailid(String emailid) {
		// TODO Auto-generated method stub
		return regRepo.searchByEmailid(emailid);
	}


}