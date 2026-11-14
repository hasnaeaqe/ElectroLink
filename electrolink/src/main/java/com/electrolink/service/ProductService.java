package com.electrolink.service;


import com.electrolink.model.Product;
import com.electrolink.repository.ProductRepository;
import com.electrolink.exception.ConflictException;

import org.springframework.stereotype.Service;
import com.electrolink.exception.ResourceNotFoundException;
import com.electrolink.repository.CategoryRepository;

import java.math.BigDecimal;
import java.util.List;


@Service

public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }


    private void verifierCategorie(Product product) {
        if (product.getCategory() != null && product.getCategory().getId() != null
                && !categoryRepository.existsById(product.getCategory().getId())) {
            throw new ResourceNotFoundException("Catégorie introuvable avec l'id : " + product.getCategory().getId());
        }
    }

    public List<Product> getAllProducts(){
        return productRepository.findAll();
    }

    public Product getProductById(Long id){
        return productRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Produit introuvable avec l'id : " + id));
    }

    public Product createProduct(Product product){
        String name = product.getName().trim();
        if (productRepository.existsByNameIgnoreCase(name)) {
            throw new ConflictException("Un produit avec le nom « " + name + " » existe déjà");
        }
        product.setName(name);
        verifierCategorie(product);
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product product){
        Product existeProduct = productRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Produit introuvable avec l'id : " + id));
        String name = product.getName().trim();
        if (productRepository.existsByNameIgnoreCaseAndIdNot(name, id)) {
            throw new ConflictException("Un produit avec le nom « " + name + " » existe déjà");
        }
        verifierCategorie(product);
        existeProduct.setName(name);
        existeProduct.setBrand(product.getBrand());
        existeProduct.setDescription(product.getDescription());
        existeProduct.setPrice(product.getPrice());
        existeProduct.setStockQuantity(product.getStockQuantity());
        existeProduct.setSpecifications(product.getSpecifications());
        existeProduct.setImageUrl(product.getImageUrl());
        existeProduct.setCategory(product.getCategory());
        return productRepository.save(existeProduct);
    }

    public void deleteProduct(Long id){
        if (!productRepository.existsById(id)){
            throw new ResourceNotFoundException("Produit introuvable avec l'id : " + id);
        }
        productRepository.deleteById(id);
    }

    public List<Product> searchProducts(String name, Long categoryId){
        boolean hasName = name != null && !name.isBlank();
        if (hasName && categoryId != null){
            return productRepository
                    .findByNameContainingIgnoreCaseAndCategoryId(
                            name.trim(), categoryId);
        }

        if (hasName){
            return productRepository.findByNameContainingIgnoreCase(name.trim());
        }

        if (categoryId != null){
            return productRepository.findByCategoryId(categoryId);
        }

        return productRepository.findAll();
    }

    public List<Product> getProductByPrice(BigDecimal lowPrice, BigDecimal highPrice){
        if (lowPrice != null && highPrice != null) {
            return productRepository.findByPriceIsBetween(lowPrice, highPrice);
        }
        if (lowPrice != null) {
            return productRepository.findByPriceGreaterThanEqual(lowPrice);
        }
        if(highPrice != null){
            return productRepository.findByPriceLessThanEqual(highPrice);
        }
        return productRepository.findAll();
    }
}
