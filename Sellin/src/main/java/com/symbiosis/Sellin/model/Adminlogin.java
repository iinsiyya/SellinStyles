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
public class Adminlogin {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private int aid;
	@NotBlank(message="Email must be not blank")
	@Email(message="Invalid email")
	private String aemailid;
	@NotBlank(message="Password must be not blank")
	@Pattern(regexp="^[a-zA-Z0-9!@#$%^&*]{8,12}$",message="weak password")
	private String password;
	public int getAid() {
		return aid;
	}
	public void setAid(int aid) {
		this.aid = aid;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getAemailid() {
		return aemailid;
	}
	public void setAemailid(String aemailid) {
		this.aemailid = aemailid;
	}
	
}