package com.symbiosis.Sellin.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.symbiosis.Sellin.model.Myorder;
import com.symbiosis.Sellin.repository.MyorderRepository;
import com.symbiosis.Sellin.service.MyorderService;

@Service
public class MyorderServiceImpl implements MyorderService {

    @Autowired
    private MyorderRepository repo;

    @Override
    public List<Myorder> getAllOrders() {
        return repo.findAll();
    }

    @Override
    public Myorder getOrderById(Long oid) {
        return repo.findById(oid).orElse(null);
    }

    @Override
    public Myorder saveOrder(Myorder order) {
        return repo.save(order);
    }

    @Override
    public void deleteOrder(Long oid) {
        repo.deleteById(oid);
    }

    @Override
    public List<Myorder> getOrdersByUser(String emailid) {
        return repo.findByEmailid(emailid);
    }
}