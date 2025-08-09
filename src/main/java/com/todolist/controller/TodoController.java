package com.todolist.controller;

import com.todolist.model.Todo;
import com.todolist.service.TodoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"}, allowCredentials = "false")
public class TodoController {

    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    @GetMapping
    public List<Todo> getAllTodos() {
        return todoService.getAllTodos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
        Optional<Todo> todo = todoService.getTodoById(id);
        return todo.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Todo createTodo(@RequestBody Map<String, Object> payload) {
        String text = (String) payload.get("text");
        String priority = (String) payload.getOrDefault("priority", "Medium");
        String dueDateStr = (String) payload.get("dueDate");
        LocalDate dueDate = (dueDateStr != null && !dueDateStr.isBlank()) ? LocalDate.parse(dueDateStr) : null;

        if (priority == null || priority.isBlank()) priority = "Medium";
        return todoService.createTodo(text, priority, dueDate);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        String text = (String) payload.get("text");
        Boolean completed = (payload.get("completed") != null) ? (Boolean) payload.get("completed") : null;
        String priority = (String) payload.get("priority");

        String dueDateStr = (String) payload.get("dueDate");
        LocalDate dueDate = (dueDateStr != null && !dueDateStr.isBlank()) ? LocalDate.parse(dueDateStr) : null;

        Todo updated = todoService.updateTodo(id, text, completed, priority, dueDate);
        if (updated != null) return ResponseEntity.ok(updated);
        return ResponseEntity.notFound().build();
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Todo> toggleTodo(@PathVariable Long id) {
        Todo toggled = todoService.toggleTodo(id);
        if (toggled != null) return ResponseEntity.ok(toggled);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        boolean ok = todoService.deleteTodo(id);
        return ok ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping("/filter")
    public List<Todo> getTodosByStatus(@RequestParam Boolean completed) {
        return todoService.getTodosByStatus(completed);
    }

    @GetMapping("/count/active")
    public Map<String, Long> getActiveTodosCount() {
        long count = todoService.countActiveTodos();
        return Map.of("activeCount", count);
    }

    @DeleteMapping("/completed")
    public ResponseEntity<Void> deleteCompletedTodos() {
        todoService.deleteCompletedTodos();
        return ResponseEntity.noContent().build();
    }
}
