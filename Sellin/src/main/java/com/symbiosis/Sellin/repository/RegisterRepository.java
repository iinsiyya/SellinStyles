package com.symbiosis.Sellin.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.symbiosis.Sellin.model.Register;

@Repository
@Qualifier("regRepo")

public interface RegisterRepository extends JpaRepository<Register,Integer>{
	Register searchByEmailid(String emailid);
	List<Register> findAllByEmailidAndPassword(String emailid, String password);
}