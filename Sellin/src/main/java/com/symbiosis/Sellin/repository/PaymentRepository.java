package com.symbiosis.Sellin.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.symbiosis.Sellin.model.Adminlogin;
import com.symbiosis.Sellin.model.Payment;

@Repository
@Qualifier("paymentRepo")
public interface PaymentRepository extends JpaRepository<Payment,Integer> {
	List<Payment> findAllByEmailid(String emailid);

	List<Payment> findByEmailidAndPassword(String emailid, String password);


}
