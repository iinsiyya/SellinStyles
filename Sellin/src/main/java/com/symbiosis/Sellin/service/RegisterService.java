package com.symbiosis.Sellin.service;

import java.util.List;
import com.symbiosis.Sellin.model.Register;

public interface RegisterService {
	Register insert(Register r);
	void delete(int id);
	Register search(int id);
	Register update(int id,Register r);
	List<Register> getAll();
	List<Register>login(String emailid,String password);
	Register searchByEmailid(String emailid);
}
