package com.jasminn1.CRUD.Controller;

import com.jasminn1.CRUD.DTO.StockDTO;
import com.jasminn1.CRUD.Class.Stock;
import com.jasminn1.CRUD.Service.StockService;
import com.jasminn1.CRUD.Service.SupplierService;
import com.jasminn1.CRUD.Service.ProductService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/stocks")
public class StockViewController {

    private final StockService stockService;
    private final SupplierService supplierService;
    private final ProductService productService;

    public StockViewController(StockService stockService,
                               SupplierService supplierService,
                               ProductService productService) {
        this.stockService = stockService;
        this.supplierService = supplierService;
        this.productService = productService;
    }

    @GetMapping
    public String listStocks(Model model) {
        List<Stock> stocks = stockService.findAll();
        model.addAttribute("stocks", stocks);
        return "stock-list"; // Your HTML file name
    }

    @GetMapping("/add")
    public String showAddForm(Model model) {
        model.addAttribute("stockDTO", new StockDTO());
        model.addAttribute("products", productService.findAll());
        model.addAttribute("suppliers", supplierService.getAllSuppliers());
        return "add-stock"; // Create this HTML file
    }

    @PostMapping("/save")
    public String saveStock(
            @Valid @ModelAttribute("stockDTO") StockDTO stockDTO,
            BindingResult result,
            Model model
    ) {
        if (result.hasErrors()) {
            model.addAttribute("products", productService.findAll());
            model.addAttribute("suppliers", supplierService.getAllSuppliers());
            return "add-stock";
        }

        stockService.save(stockDTO);
        return "redirect:/stocks";
    }

    @GetMapping("/delete/{id}")
    public String deleteStock(@PathVariable Integer id) {
        stockService.delete(id);
        return "redirect:/stocks";
    }
}
