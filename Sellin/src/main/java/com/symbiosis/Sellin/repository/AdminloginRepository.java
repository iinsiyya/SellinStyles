package com.symbiosis.Sellin.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.symbiosis.Sellin.model.Adminlogin;
import com.symbiosis.Sellin.model.Register;
@Repository
@Qualifier("admRepo")
public interface AdminloginRepository extends JpaRepository<Adminlogin,Integer>{
	List<Adminlogin>findAllByAemailidAndPassword(String aemailid, String password);
}