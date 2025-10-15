package com.symbiosis.Sellin.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.symbiosis.Sellin.model.Myorder;
import java.util.List;

public interface MyorderRepository extends JpaRepository<Myorder, Long> {
    List<Myorder> findByEmailid(String emailid);
}