package com.jasminn1.CRUD.Service;

import com.jasminn1.CRUD.DTO.ProductDTO;
import com.jasminn1.CRUD.Class.Product;
import com.jasminn1.CRUD.Exemptions.ResourceNotFoundException;
import com.jasminn1.CRUD.Repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }


    public List<Product> findAll() {
        return productRepository.findAll();
    }


    public Product save(ProductDTO dto) {
        Product product = new Product();
        product.setProductName(dto.getProductName());
        product.setProductType(dto.getProductType());
        product.setPricePerKilo(dto.getPricePerKilo());
        return productRepository.save(product);
    }


    public Product update(Integer id, ProductDTO dto) {
        Product product = findById(id); // reuse findById
        product.setProductName(dto.getProductName());
        product.setProductType(dto.getProductType());
        product.setPricePerKilo(dto.getPricePerKilo());
        return productRepository.save(product);
    }


    public void delete(Integer id) {
        productRepository.deleteById(id);
    }


    public Product findById(Integer id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", id));
    }


    public List<Product> searchProducts(String keyword) {
        return productRepository.findByProductNameContainingIgnoreCaseOrProductTypeContainingIgnoreCase(keyword, keyword);
    }


}
