package com.symbiosis.Sellin.model;

import jakarta.persistence.*;

@Entity
@Table(name="myorder")
public class Myorder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long oid;

    private String emailid;
    private String pname;
    private String category;
    private String gender;
    private String size;
    private int quantity;
    private double price;
    private double total;
    private String pimg;

    // Getters and Setters
    public Long getOid() { return oid; }
    public void setOid(Long oid) { this.oid = oid; }

    public String getEmailid() { return emailid; }
    public void setEmailid(String emailid) { this.emailid = emailid; }

    public String getPname() { return pname; }
    public void setPname(String pname) { this.pname = pname; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getSize() { return size; }
    public void setSize(String size) { this.size = size; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public double getTotal() { return total; }
    public void setTotal(double total) { this.total = total; }

    public String getPimg() { return pimg; }
    public void setPimg(String pimg) { this.pimg = pimg; }
}