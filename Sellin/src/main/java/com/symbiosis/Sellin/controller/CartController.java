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
import com.symbiosis.Sellin.service.CartService;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:4200")

@RestController
@RequestMapping("/api/")

public class CartController {

	@Autowired
	private CartService cs;

    @GetMapping("/Cart")
    public List<Cart> getAllcmp() {
        List<Cart> li = cs.getAll();
        return li;
    }

    @PostMapping("/Cart")
    public ResponseEntity<Cart> addcmp(@Valid @RequestBody Cart e) {
        Cart cm = cs.insert(e);
        return new ResponseEntity<Cart>(cm, HttpStatus.CREATED);
    }

    @DeleteMapping("/Cart/{cid}")
    public ResponseEntity<Void> del(@PathVariable("cid") int cid) {
        cs.delete(cid);
        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/Cart/{cid}")
    public ResponseEntity<Cart> update(@PathVariable("cid") int cid, @Valid @RequestBody Cart cmp) {
        Cart cm = cs.update(cid, cmp);
        return new ResponseEntity<Cart>(cm, HttpStatus.OK);
    }

   @GetMapping("/Cart/{cid}")
   public ResponseEntity<Cart> search(@PathVariable("cid") int cid)
   {
	   Cart cm=cs.search(cid);
	   return new ResponseEntity<Cart>(cm, HttpStatus.OK);
   }
    
    @GetMapping("/Cart/{cmailid}/{password}")
    public ResponseEntity<List<Cart>> findByEmailidAndPassword(@PathVariable String emailid, @PathVariable String password) {
       List< Cart> cm = cs.findByEmailid(emailid);
        return new ResponseEntity<>(cm, HttpStatus.OK);
    }
}
