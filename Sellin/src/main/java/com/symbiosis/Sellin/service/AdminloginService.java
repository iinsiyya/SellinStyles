package com.symbiosis.Sellin.service;

import java.util.List;

import com.symbiosis.Sellin.model.Adminlogin;


public interface AdminloginService {
	Adminlogin insert(Adminlogin r);
	void delete(int id);
	Adminlogin search(int id);
	Adminlogin update(int id,Adminlogin r);
	List<Adminlogin> getAll();
	List<Adminlogin>login(String aemail,String password);
}