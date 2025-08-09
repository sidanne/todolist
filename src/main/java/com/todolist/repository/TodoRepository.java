package com.todolist.repository;

import com.todolist.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    
    // Méthodes automatiques héritées de JpaRepository :
    // - save(Todo todo) : sauvegarder
    // - findAll() : récupérer tous les todos
    // - findById(Long id) : trouver par ID
    // - deleteById(Long id) : supprimer par ID
    
    // Méthodes personnalisées (Spring les génère automatiquement)
    List<Todo> findByCompleted(Boolean completed);
    
    List<Todo> findByTextContainingIgnoreCase(String text);
    
    long countByCompleted(Boolean completed);

    long countByCompletedFalse();

    void deleteByCompletedTrue();
}