package com.symbiosis.Sellin.service;

import java.util.List;

import com.symbiosis.Sellin.model.Product;

import jakarta.validation.Valid;


public interface ProductService {

	List<Product> getAll();

	Product insert(@Valid Product e);

	void delete(int oid);

	Product update(int oid, @Valid Product emp);

	Product search(int cid);

	List<Product> findAllByCategory(String category);


}
