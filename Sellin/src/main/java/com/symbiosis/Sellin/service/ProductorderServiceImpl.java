package com.symbiosis.Sellin.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.symbiosis.Sellin.exception.ResourceNotFoundException;
import com.symbiosis.Sellin.model.Cart;
import com.symbiosis.Sellin.model.Productorder;
import com.symbiosis.Sellin.repository.ProductorderRepository;

import jakarta.validation.Valid;
@Service
public class ProductorderServiceImpl implements ProductorderService{
	@Autowired
	@Qualifier("proRepo")
	private ProductorderRepository proRepo;

	@Override
	public List<Productorder> getAll() {
		// TODO Auto-generated method stub
		return proRepo.findAll();
	}

	@Override
	public Productorder insert(@Valid Productorder pos) {
		return proRepo.save(pos);	
	}

	@Override
	public void delete(int oid) {
		Productorder po=proRepo.findById(oid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+oid));
		proRepo.deleteById(oid);			
	}

	@Override
	public Productorder update(int oid, @Valid Productorder pop) {
		Productorder po=proRepo.findById(oid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+oid));
		po.setEmailid(pop.getEmailid());
		po.setPimg(pop.getPimg());
		po.setPname(pop.getPname());
		po.setCategory(pop.getCategory());
		po.setDname(pop.getDname());
		po.setSize(pop.getSize());
		po.setCname(pop.getCname());
		po.setGender(pop.getGender());
		po.setPrice(pop.getPrice());
        return proRepo.save(po);
	}


	@Override
	public List<Productorder> findAllByEmailid(String emailid) {
		// TODO Auto-generated method stub
		return proRepo.findAllByEmailid(emailid);
	}

	@Override
	public Productorder search(int oid) {
		Productorder po=proRepo.findById(oid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+oid));
		return po;
	}

	

	
	

}