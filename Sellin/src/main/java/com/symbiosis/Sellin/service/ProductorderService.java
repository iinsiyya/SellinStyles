package com.symbiosis.Sellin.service;

import java.util.List;

import com.symbiosis.Sellin.model.Productorder;

import jakarta.validation.Valid;


public interface ProductorderService {

	List<Productorder> getAll();

	Productorder insert(@Valid Productorder e);

	void delete(int oid);

	Productorder update(int oid, @Valid Productorder pop);

	Productorder search(int oid);

	List<Productorder> findAllByEmailid(String emailid);









}
