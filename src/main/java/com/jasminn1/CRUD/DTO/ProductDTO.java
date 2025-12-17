package com.jasminn1.CRUD.DTO;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public class ProductDTO {

    @NotBlank
    private String productName;

    @NotBlank
    private String productType;

    @NotNull
    @DecimalMin("0.01")
    private BigDecimal pricePerKilo;

    // getters & setters
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public String getProductType() { return productType; }
    public void setProductType(String productType) { this.productType = productType; }

    public BigDecimal getPricePerKilo() { return pricePerKilo; }
    public void setPricePerKilo(BigDecimal pricePerKilo) { this.pricePerKilo = pricePerKilo; }
}

