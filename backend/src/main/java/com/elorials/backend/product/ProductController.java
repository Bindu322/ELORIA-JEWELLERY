package com.elorials.backend.product;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://eloria-jewellery.vercel.app"
})

public class ProductController {

    private final ProductRepository productRepository;

    public ProductController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        return productRepository.save(product);
    }

    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productRepository.findById(id).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productRepository.deleteById(id);
    }

    @PatchMapping("/{id}")
public Product updateProduct(
        @PathVariable Long id,
        @RequestBody Product updatedProduct) {

    Product product = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));

    if (updatedProduct.getName() != null) {
        product.setName(updatedProduct.getName());
    }

    if (updatedProduct.getDescription() != null) {
        product.setDescription(updatedProduct.getDescription());
    }

    if (updatedProduct.getPrice() != null) {
        product.setPrice(updatedProduct.getPrice());
    }

    if (updatedProduct.getCategory() != null) {
        product.setCategory(updatedProduct.getCategory());
    }

    if (updatedProduct.getImageUrl() != null) {
        product.setImageUrl(updatedProduct.getImageUrl());
    }

    return productRepository.save(product);
}
}