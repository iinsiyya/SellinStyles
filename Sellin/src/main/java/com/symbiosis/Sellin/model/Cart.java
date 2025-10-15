package com.symbiosis.Sellin.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Entity
public class Cart {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int cid;

    @NotBlank(message = "EmailId cannot be blank")
    @Email(message = "Invalid email format")
    private String emailid;

    
    @NotBlank(message = "Image cannot be blank")
    private String pimg;

	@NotBlank(message = "Product name cannot be blank")
    @Pattern(regexp = "^[a-zA-Z]+$", message = "Product name can contain only alphabets")
    private String pname;
	
	 
	 @NotBlank(message = "Price cannot be blank")
	    @Size(min = 3, message = "Price must be at least 5 characters long")
	    private String price;
	 
	 
	 @NotBlank(message = "Quantity cannot be blank")
	    private String quantity;



	public String getPimg() {
		return pimg;
	}


	public void setPimg(String pimg) {
		this.pimg = pimg;
	}


	public String getPname() {
		return pname;
	}


	public void setPname(String pname) {
		this.pname = pname;
	}


	public String getPrice() {
		return price;
	}


	public void setPrice(String price) {
		this.price = price;
	}


	public String getQuantity() {
		return quantity;
	}


	public void setQuantity(String quantity) {
		this.quantity = quantity;
	}


	public String getEmailid() {
		return emailid;
	}


	public void setEmailid(String emailid) {
		this.emailid = emailid;
	}


	
	 
	
}
