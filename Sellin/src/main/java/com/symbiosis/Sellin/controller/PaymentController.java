package com.symbiosis.Sellin.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.symbiosis.Sellin.model.Cart;
import com.symbiosis.Sellin.model.Payment;
import com.symbiosis.Sellin.model.Product;
import com.symbiosis.Sellin.service.PaymentService;

import jakarta.validation.Valid;


@CrossOrigin(origins="http://localhost:4200")
@RestController
@RequestMapping("/api/")

public class PaymentController {

	@Autowired
	private PaymentService pms;


    @GetMapping("/Payment")
    public List<Payment> getAllpmp() {
        return pms.getAll();

    }

    @PostMapping("/Payment")
    public ResponseEntity<Payment> addpmp(@Valid @RequestBody Payment e) {
        Payment pm = pms.insert(e);
        return new ResponseEntity<Payment>(pm, HttpStatus.CREATED);
    }

    @DeleteMapping("/Payment/{pid}")
    public ResponseEntity<Void> del(@PathVariable("pid") int pid) {
        pms.delete(pid);
        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/Payment/{pid}")
    public ResponseEntity<Payment> update(@PathVariable("pid") int pid, @Valid @RequestBody Payment pmp) {
        Payment pm = pms.update(pid, pmp);
        return new ResponseEntity<Payment>(pm, HttpStatus.OK);
    }

    @GetMapping("/Payment/{pid}")
    public ResponseEntity<Payment> search(@PathVariable("pid") int pid)
    {
    	Payment pm=pms.search(pid);
 	   return new ResponseEntity<Payment>(pm, HttpStatus.OK);
    }
    
    
    @GetMapping("/Payment/{pmailid}/{password}")
    public ResponseEntity<List<Payment>> findByEmailidAndPassword(@PathVariable String emailid, @PathVariable String password) {
       List< Payment> pm = pms.findByEmailidAndPassword(emailid,password);
        return new ResponseEntity<>(pm, HttpStatus.OK);
    }
}
