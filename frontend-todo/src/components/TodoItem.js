import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span
        style={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          flex: 1,
          marginLeft: '10px'
        }}
      >
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} className="delete-btn">
        ❌
      </button>
    </div>
  );
};

export default TodoItem;
