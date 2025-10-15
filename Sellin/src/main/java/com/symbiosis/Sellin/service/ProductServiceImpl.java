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
import com.symbiosis.Sellin.model.Cart;
import com.symbiosis.Sellin.model.Product;
import com.symbiosis.Sellin.model.Productorder;
import com.symbiosis.Sellin.model.Register;
import com.symbiosis.Sellin.repository.ProductRepository;

import jakarta.validation.Valid;

@Service
public class ProductServiceImpl implements ProductService  {
	@Autowired
	@Qualifier("addpRepo")
	private ProductRepository addpRepo;

	@Override
	public List<Product> getAll() {
		// TODO Auto-generated method stub
		return addpRepo.findAll();
	}

	@Override
	public Product insert(@Valid Product pos) {
		// TODO Auto-generated method stub
		return addpRepo.save(pos);	
	}

	@Override
	public void delete(int oid) {
		Product po=addpRepo.findById(oid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+oid));
		addpRepo.deleteById(oid);			
	}

	@Override
	public Product update(int oid, @Valid Product p) {
		Product po=addpRepo.findById(oid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+oid));
		po.setCategory(p.getCategory());
		po.setDname(p.getDname());
		po.setCategory(p.getCategory());
		po.setCname(p.getCname());
		po.setPimg(p.getPimg());
		po.setGender(p.getGender());
		po.setPrice(p.getPrice());
		po.setSize(p.getSize());
		return addpRepo.save(po);
	}



	@Override
	public Product search(int oid) {
		Product cm=addpRepo.findById(oid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+oid));
		return cm;
	}

	@Override
	public List<Product> findAllByCategory(String category) {
		return addpRepo.findAllByCategory(category);
	}
	}

