package com.symbiosis.Sellin.service;

import java.util.List;
import com.symbiosis.Sellin.model.Myorder;

public interface MyorderService {
    List<Myorder> getAllOrders();
    Myorder getOrderById(Long oid);
    Myorder saveOrder(Myorder order);
    void deleteOrder(Long oid);
    List<Myorder> getOrdersByUser(String emailid);
}