package com.symbiosis.Sellin.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
//Add products by admin
@Entity
public class Product {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int oid;
	@NotBlank(message = "Product name can contain only alphabets")
	@Pattern(regexp = "[A-Za-z0-9 ]+", message = "Product name can contain letters and numbers")
	private String pname;

	@NotBlank(message = "Image cannot be blank")
	private String pimg;
	
	@NotBlank(message = "Description cannot be blank")
	@Pattern(regexp = "^[A-Za-z0-9 ]+$", message = "Description can contain letters, numbers, and spaces")
	private String dname;

	@NotBlank(message = "Size cannot be blank")
	private String size;

	@NotBlank(message = "Gender cannot be blank")
	private String gender;

	@NotBlank(message = "Price cannot be blank")
	private String price;

	@NotBlank(message = "Category cannot be blank")
	private String category;
	
	@NotBlank(message = "Sub Category can contain only alphabets")
	@Pattern(regexp = "[A-Za-z0-9 ]+", message = "Sub Category can contain letters and numbers")
	private String cname;



	public String getPname() {
		return pname;
	}

	public void setPname(String pname) {
		this.pname = pname;
	}
	

	public String getCname() {
		return cname;
	}

	public void setCname(String cname) {
		this.cname = cname;
	}

	public String getDname() {
		return dname;
	}

	public void setDname(String dname) {
		this.dname = dname;
	}

	public String getSize() {
		return size;
	}

	public void setSize(String size) {
		this.size = size;
	}


	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public String getPrice() {
		return price;
	}

	public void setPrice(String price) {
		this.price = price;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getPimg() {
		return pimg;
	}

	public void setPimg(String pimg) {
		this.pimg = pimg;
	}

	
}
