package com.jasminn1.CRUD.Controller;

import com.jasminn1.CRUD.Class.Product;
import com.jasminn1.CRUD.DTO.ProductDTO;
import com.jasminn1.CRUD.Service.ProductService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/")
public class HomeController {

    private final ProductService productService;

    public HomeController(ProductService productService) {
        this.productService = productService;
    }

    /* =========================
       HOME + SEARCH PRODUCTS
       ========================= */
    @GetMapping
    public String index(
            @RequestParam(value = "search", required = false) String search,
            Model model
    ) {
        List<Product> products;

        if (search != null && !search.trim().isEmpty()) {
            products = productService.searchProducts(search);
        } else {
            products = productService.findAll();
        }

        model.addAttribute("products", products);
        model.addAttribute("search", search);
        return "index";
    }

    /* =========================
       ADD PRODUCT FORM
       ========================= */
    @GetMapping("/add")
    public String addForm(Model model) {
        model.addAttribute("productDTO", new ProductDTO());
        return "new";
    }

    /* =========================
       SAVE PRODUCT
       ========================= */
    @PostMapping("/save")
    public String saveProduct(
            @Valid @ModelAttribute("productDTO") ProductDTO productDTO,
            BindingResult result
    ) {
        if (result.hasErrors()) return "new";
        productService.save(productDTO);
        return "redirect:/";
    }

    /* =========================
       DELETE PRODUCT
       ========================= */
    @GetMapping("/delete/{id}")
    public String deleteProduct(@PathVariable Long id) {
        productService.delete(id);
        return "redirect:/";
    }

    /* =========================
       EDIT PRODUCT FORM
       ========================= */
    @GetMapping("/edit/{id}")
    public String editProduct(@PathVariable Long id, Model model) {

        Product product = productService.findById(id);

        ProductDTO productDTO = new ProductDTO();
        productDTO.setProductName(product.getProductName());
        productDTO.setProductType(product.getProductType());
        productDTO.setPricePerKilo(product.getPricePerKilo());

        model.addAttribute("productDTO", productDTO);
        model.addAttribute("productId", id);

        return "edit";
    }

    /* =========================
       UPDATE PRODUCT
       ========================= */
    @PostMapping("/update/{id}")
    public String updateProduct(
            @PathVariable Long id,
            @Valid @ModelAttribute("productDTO") ProductDTO productDTO,
            BindingResult result,
            Model model
    ) {
        if (result.hasErrors()) {
            model.addAttribute("productId", id);
            return "edit";
        }

        productService.update(id, productDTO);
        return "redirect:/";
    }
}
