package com.jasminn1.CRUD.Service;

import com.jasminn1.CRUD.Class.Product;
import com.jasminn1.CRUD.Class.Stock;
import com.jasminn1.CRUD.Class.Supplier;
import com.jasminn1.CRUD.DTO.StockDTO;
import com.jasminn1.CRUD.Exemptions.ResourceNotFoundException;
import com.jasminn1.CRUD.Repository.ProductRepository;
import com.jasminn1.CRUD.Repository.StockRepository;
import com.jasminn1.CRUD.Repository.SupplierRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StockService {

    private final StockRepository stockRepository;
    private final ProductRepository productRepository;
    private final SupplierRepository supplierRepository;

    public StockService(
            StockRepository stockRepository,
            ProductRepository productRepository,
            SupplierRepository supplierRepository
    ) {
        this.stockRepository = stockRepository;
        this.productRepository = productRepository;
        this.supplierRepository = supplierRepository;
    }

    /* =========================
       GET ALL STOCKS
       ========================= */
    public List<Stock> findAll() {
        return stockRepository.findAll();
    }

    /* =========================
       GET STOCK BY ID
       ========================= */
    public Stock findById(Integer id) {
        return stockRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stock", id));
    }

    public boolean existsById(Integer id) {
        return stockRepository.existsById(id);
    }

    /* =========================
       CREATE STOCK
       ========================= */
    public Stock save(StockDTO dto) {
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", dto.getProductId()));

        Supplier supplier = supplierRepository.findById(dto.getSupplierId())
                .orElseThrow(() -> new ResourceNotFoundException("Supplier", dto.getSupplierId()));

        Stock stock = new Stock();
        stock.setProduct(product);
        stock.setSupplier(supplier);
        stock.setQuantityInStock(dto.getQuantityInStock());

        return stockRepository.save(stock);
    }

    /* =========================
       UPDATE STOCK
       ========================= */
    public Stock update(Integer id, StockDTO dto) {
        Stock stock = findById(id);

        if (dto.getProductId() != null) {
            Product product = productRepository.findById(dto.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product", dto.getProductId()));
            stock.setProduct(product);
        }

        if (dto.getSupplierId() != null) {
            Supplier supplier = supplierRepository.findById(dto.getSupplierId())
                    .orElseThrow(() -> new ResourceNotFoundException("Supplier", dto.getSupplierId()));
            stock.setSupplier(supplier);
        }

        if (dto.getQuantityInStock() != null) {
            stock.setQuantityInStock(dto.getQuantityInStock());
        }

        return stockRepository.save(stock);
    }

    /* =========================
       DELETE STOCK
       ========================= */
    public void delete(Integer id) {
        Stock stock = findById(id);
        stockRepository.delete(stock);
    }
}
