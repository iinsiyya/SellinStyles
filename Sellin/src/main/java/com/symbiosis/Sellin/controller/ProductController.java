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

import com.symbiosis.Sellin.model.Product;
import com.symbiosis.Sellin.model.Productorder;
import com.symbiosis.Sellin.service.ProductService;

import jakarta.validation.Valid;



@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/")
public class ProductController {

	@Autowired
	private ProductService ps;
	

    @GetMapping("/product")
    public List<Product> getAll() {
        return ps.getAll();
        
    }

    @PostMapping("/product")
    public ResponseEntity<Product> addpro(@Valid @RequestBody Product e) {
        Product ap = ps.insert(e);
        return new ResponseEntity<Product>(ap, HttpStatus.CREATED);
    }
    

    @DeleteMapping("/product/{oid}")
    public ResponseEntity<Void> del(@PathVariable("oid") int oid) {
        ps.delete(oid);
        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/product/{oid}")
    public ResponseEntity<Product> update(@PathVariable("oid") int oid, @Valid @RequestBody Product app) {
        Product ap = ps.update(oid, app);
        return new ResponseEntity<Product>(ap, HttpStatus.OK);
    }

    @GetMapping("/product/{oid}")
    public ResponseEntity<Product> search(@PathVariable("oid") int oid)
    {
 	   Product ap=ps.search(oid);
 	   return new ResponseEntity<Product>(ap, HttpStatus.OK);
    }
    @GetMapping("/product/category/{category}")
    public ResponseEntity<List<Product>> findAllByCategory(@PathVariable String category) {
    	   List<Product> ap = ps.findAllByCategory(category);
    	   return new ResponseEntity<>(ap, HttpStatus.OK);
    	}

}



