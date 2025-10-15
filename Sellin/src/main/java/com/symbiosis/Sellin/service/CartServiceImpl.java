package com.symbiosis.Sellin.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.symbiosis.Sellin.exception.ResourceNotFoundException;
import com.symbiosis.Sellin.model.Cart;
import com.symbiosis.Sellin.repository.CartRepository;

import jakarta.validation.Valid;

@Service

public class CartServiceImpl implements CartService{
	@Autowired
	@Qualifier("cartRepo")
	private CartRepository cartRepo;

	@Override
	public List<Cart> getAll() {
		// TODO Auto-generated method stub
		return cartRepo.findAll();
	}

	@Override
	public Cart insert(@Valid Cart e) {
		// TODO Auto-generated method stub
		return cartRepo.save(e);
	}

	@Override
	public void delete(int cid) {
		Cart cm=cartRepo.findById(cid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+cid));
		cartRepo.deleteById(cid);			
	}

	@Override
	public Cart update(int cid,Cart cmp) {
		Cart cm=cartRepo.findById(cid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+cid));
		cm.setEmailid(cmp.getEmailid());
		cm.setPname(cmp.getPname());
		cm.setPrice(cmp.getPrice());
		cm.setQuantity(cmp.getQuantity());
		cm.setPimg(cmp.getPimg());
		
		return cartRepo.save(cm);
	}


	@Override
	public Cart search(int cid) {
		Cart cm=cartRepo.findById(cid).orElseThrow(()->new ResourceNotFoundException("Customer not found with id "+cid));
 
		return cm;
	}

	@Override
	public List<Cart> findByEmailid(String emailid) {
		// TODO Auto-generated method stub
		return cartRepo.findByEmailid(emailid);

	}

	


}
