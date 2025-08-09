package com.todolist.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "todos")
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String text;

    @Column(nullable = false)
    private Boolean completed = false;

    @Column(name = "created_at")
    private LocalDate createdAt = LocalDate.now();

    // Nouveaux champs
    @Column(length = 10)
    private String priority = "Medium"; // Low | Medium | High

    @Column(name = "due_date")
    private LocalDate dueDate; // nullable

    public Todo() {}

    public Todo(String text) {
        this.text = text;
        this.completed = false;
        this.createdAt = LocalDate.now();
        this.priority = "Medium";
    }

    public Todo(String text, String priority, LocalDate dueDate) {
        this.text = text;
        this.completed = false;
        this.createdAt = LocalDate.now();
        this.priority = (priority != null ? priority : "Medium");
        this.dueDate = dueDate;
    }

    // Getters/Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }

    public LocalDate getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDate createdAt) { this.createdAt = createdAt; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
}
