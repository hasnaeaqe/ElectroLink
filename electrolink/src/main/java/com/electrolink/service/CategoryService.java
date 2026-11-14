package com.electrolink.service;

import com.electrolink.exception.ConflictException;
import com.electrolink.exception.ResourceNotFoundException;
import com.electrolink.model.Category;
import com.electrolink.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository){
        this.categoryRepository = categoryRepository;
    }

    public List<Category> getAllCategories(){
        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id){
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Catégorie introuvable avec l'id : " + id));
    }

    public Category createCategory(Category category){
        String name = category.getName().trim();
        if (categoryRepository.existsByNameIgnoreCase(name)) {
            throw new ConflictException("Une catégorie avec le nom « " + name + " » existe déjà");
        }
        category.setName(name);
        return categoryRepository.save(category);
    }

    public Category updateCategory(Long id, Category category){
        Category existeCategory = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Catégorie introuvable avec l'id : " + id));
        String name = category.getName().trim();
        if (categoryRepository.existsByNameIgnoreCaseAndIdNot(name, id)) {
            throw new ConflictException("Une catégorie avec le nom « " + name + " » existe déjà");
        }
        existeCategory.setName(name);
        existeCategory.setDescription(category.getDescription());
        existeCategory.setImageUrl(category.getImageUrl());
        return categoryRepository.save(existeCategory);
    }

    public void deleteCategory(Long id){
        if (!categoryRepository.existsById(id)){
            throw new ResourceNotFoundException("Catégorie introuvable avec l'id : " + id);
        }
        categoryRepository.deleteById(id);
    }

    public List<Category> searchCategories(String name){
        if (name != null && !name.isBlank()){
            return categoryRepository.findByNameContainingIgnoreCase(name.trim());
        }
        return categoryRepository.findAll();
    }
}