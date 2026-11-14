package com.electrolink.repository;

import com.electrolink.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    long countByCategoryId(Long categoryId);
    List<Product> findByNameContainingIgnoreCase(String name);
    List<Product> findByCategoryId(Long categoryId);
    List<Product> findByNameContainingIgnoreCaseAndCategoryId(String name, Long categoryId);
    List<Product> findByPriceIsBetween(BigDecimal lowPrice, BigDecimal highPrice);
    List<Product> findByPriceLessThanEqual(BigDecimal highPrice);
    List<Product> findByPriceGreaterThanEqual(BigDecimal lowPrice);

    boolean existsByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCaseAndIdNot(String name, Long id);
}
