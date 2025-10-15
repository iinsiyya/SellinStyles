package com.symbiosis.Sellin.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Repository;

import com.symbiosis.Sellin.model.Cart;

import jakarta.validation.Valid;

public interface CartService {

	List<Cart> getAll();

	Cart insert( Cart e);

	void delete(int cid);

	Cart update(int cid,  Cart cmp);


	List<Cart> findByEmailid(String emailid);

	Cart search(int cid);

	
	

	
}
