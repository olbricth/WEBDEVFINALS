package com.jasminn1.CRUD.Controller;

import com.jasminn1.CRUD.DTO.StockDTO;
import com.jasminn1.CRUD.Class.Stock;
import com.jasminn1.CRUD.Service.StockService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@CrossOrigin(origins = {"http://127.0.0.1:5500", "http://localhost:5500"})
@RestController
@RequestMapping("/api/stocks")
public class StockController {

    private final StockService stockService;

    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    /* =====================
       GET ALL STOCKS
       ===================== */
    @GetMapping
    public List<Stock> getAllStocks() {
        return stockService.findAll();
    }

    /* =====================
       CREATE STOCK
       ===================== */
    @PostMapping
    public Stock createStock(@Valid @RequestBody StockDTO dto) {
        return stockService.save(dto);
    }

    /* =====================
       UPDATE STOCK
       ===================== */
    @PutMapping("/{id}")
    public Stock updateStock(
            @PathVariable Integer id,
            @Valid @RequestBody StockDTO dto) {

        if (!stockService.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Stock with ID " + id + " not found"
            );
        }

        return stockService.update(id, dto);
    }

    /* =====================
       DELETE STOCK
       ===================== */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteStock(@PathVariable Integer id) {

        if (!stockService.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Stock with ID " + id + " not found"
            );
        }

        stockService.delete(id);
    }
}
