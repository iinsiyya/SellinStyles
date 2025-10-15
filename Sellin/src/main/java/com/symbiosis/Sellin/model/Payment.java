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
public class Payment {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int pid;


    @NotBlank(message = "EmailId cannot be blank")
    @Email(message = "Invalid email format")
    private String emailid;

    @NotBlank(message = "Password cannot be blank")
    @Pattern(regexp="^[a-zA-Z0-9!@#$%]{8,15}$",message="enter strong password")
    private String password;

	@NotBlank(message = "Delivery Address cannot be blank")
    private String daddress;

    @NotBlank(message = "Pincode cannot be blank")
    @Pattern(regexp = "^[0-9]{6}$", message = "pincode must be 6 digits")
    private String pincode;
    
    @NotBlank(message = "Alternate Contact number cannot be blank")
    @Pattern(regexp = "^[0-9]{10}$", message = "Contact number must be 10 digits")
    private String acontactNo;
    
    @NotBlank(message = "Payment Option  cannot be blank")
    private String poption;



    public String getEmailid() {
		return emailid;
	}

	public void setEmailid(String emailid) {
		this.emailid = emailid;
	}

	
	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getDaddress() {
		return daddress;
	}

	public void setDaddress(String daddress) {
		this.daddress = daddress;
	}

	public String getPincode() {
		return pincode;
	}

	public void setPincode(String pincode) {
		this.pincode = pincode;
	}

	public String getAcontactNo() {
		return acontactNo;
	}

	public void setAcontactNo(String acontactNo) {
		this.acontactNo = acontactNo;
	}

	public String getPoption() {
		return poption;
	}

	public void setPoption(String poption) {
		this.poption = poption;
	}

    

}
