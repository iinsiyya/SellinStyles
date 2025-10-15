package com.symbiosis.Sellin.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.symbiosis.Sellin.model.Myorder;
import com.symbiosis.Sellin.service.MyorderService;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/myorder")
public class MyorderController {

    @Autowired
    private MyorderService service;

    @GetMapping
    public List<Myorder> getAllOrders() {
        return service.getAllOrders();
    }

    @GetMapping("/{oid}")
    public Myorder getOrder(@PathVariable Long oid) {
        return service.getOrderById(oid);
    }

    @PostMapping
    public Myorder addOrder(@RequestBody Myorder order) {
        return service.saveOrder(order);
    }

    @PutMapping("/{oid}")
    public Myorder updateOrder(@PathVariable Long oid, @RequestBody Myorder order) {
        order.setOid(oid);
        return service.saveOrder(order);
    }

    @DeleteMapping("/{oid}")
    public void deleteOrder(@PathVariable Long oid) {
        service.deleteOrder(oid);
    }

    @GetMapping("/user/{emailid}")
    public List<Myorder> getOrdersByUser(@PathVariable String emailid) {
        return service.getOrdersByUser(emailid);
    }
}