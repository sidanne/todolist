package com.todolist.service;

import com.todolist.model.Todo;
import com.todolist.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TodoService {

    private final TodoRepository repo;

    public TodoService(TodoRepository repo) {
        this.repo = repo;
    }

    public List<Todo> getAllTodos() {
        // tu peux trier ici si tu veux
        return repo.findAll();
    }

    public Optional<Todo> getTodoById(Long id) {
        return repo.findById(id);
    }

    // création simple (compat)
    public Todo createTodo(String text) {
        return repo.save(new Todo(text));
    }

    // création enrichie
    public Todo createTodo(String text, String priority, LocalDate dueDate) {
        return repo.save(new Todo(text, priority, dueDate));
    }

    public Todo updateTodo(Long id, String text, Boolean completed, String priority, LocalDate dueDate) {
        return repo.findById(id).map(t -> {
            if (text != null) t.setText(text);
            if (completed != null) t.setCompleted(completed);
            if (priority != null) t.setPriority(priority);
            // autoriser dueDate à être null pour effacer
            t.setDueDate(dueDate);
            return repo.save(t);
        }).orElse(null);
    }

    public Todo toggleTodo(Long id) {
        return repo.findById(id).map(t -> {
            t.setCompleted(!Boolean.TRUE.equals(t.getCompleted()));
            return repo.save(t);
        }).orElse(null);
    }

    public boolean deleteTodo(Long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return true;
        }
        return false;
    }

    public List<Todo> getTodosByStatus(Boolean completed) {
        return repo.findByCompleted(completed);
    }

    public long countActiveTodos() {
        return repo.countByCompleted(false);
    }

    public void deleteCompletedTodos() {
        repo.countByCompleted(true);
    }
}
