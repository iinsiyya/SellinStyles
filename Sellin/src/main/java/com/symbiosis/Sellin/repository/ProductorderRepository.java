package com.symbiosis.Sellin.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.symbiosis.Sellin.model.Productorder;

@Repository
@Qualifier("proRepo")
public interface ProductorderRepository extends JpaRepository<Productorder,Integer>{

	List<Productorder> findAllByEmailid(String emailid);


}
