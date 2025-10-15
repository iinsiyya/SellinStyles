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

import com.symbiosis.Sellin.exception.ResourceNotFoundException;
import com.symbiosis.Sellin.model.Cart;
import com.symbiosis.Sellin.model.Productorder;
import com.symbiosis.Sellin.service.ProductorderService;

import jakarta.validation.Valid;
@CrossOrigin(origins = "http://localhost:4200")

@RestController
@RequestMapping("/productorder")
public class ProductorderController {

    @Autowired
    private ProductorderService pos;
    

    @GetMapping("/productorder")
    public List<Productorder> getAll() {
        
        return pos.getAll();
    }

    @PostMapping("/productorder")
    public ResponseEntity<Productorder> addpop(@Valid @RequestBody Productorder e) {
        Productorder po = pos.insert(e);
        return new ResponseEntity<Productorder>(po, HttpStatus.CREATED);
    }

    @DeleteMapping("/productorder/{oid}")
    public ResponseEntity<Void> del(@PathVariable("oid") int oid) {
        pos.delete(oid);
        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/productorder/{oid}")
    public ResponseEntity<Productorder> update(@PathVariable("oid") int oid, @Valid @RequestBody Productorder pop) {
        Productorder po = pos.update(oid, pop);
        return new ResponseEntity<Productorder>(po, HttpStatus.OK);
    }


    @GetMapping("/productorder/{oid}")
    public ResponseEntity<Productorder> search(@PathVariable("oid") int oid)
    {
    	Productorder po=pos.search(oid);
 	   return new ResponseEntity<Productorder>(po, HttpStatus.OK);
    }
    
    @GetMapping("/productorder/{emailid}/{password}")
    public ResponseEntity<List<Productorder>> findAllByEmailid(@PathVariable String emailid) {
       List< Productorder> po = pos.findAllByEmailid(emailid);
        return new ResponseEntity<>(po, HttpStatus.OK);
    }
}
